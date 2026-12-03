import type { RefObject } from 'react'
import { useCallback, useMemo, useSyncExternalStore } from 'react'

export interface UseFullscreen {
  /** Whether the Fullscreen API is available. False on the server. */
  supported: boolean
  /** True when the referenced element is the current fullscreen element. */
  isFullscreen: boolean
  /** Request fullscreen for the referenced element. */
  enter: () => Promise<void>
  /** Exit fullscreen (if active). */
  exit: () => Promise<void>
  /** Enter if not fullscreen, exit if it is. */
  toggle: () => Promise<void>
}

// `document.fullscreenElement` is read directly in getSnapshot and changes on
// `fullscreenchange`. The commands are stable methods, outside the snapshot.
function subscribe(onStoreChange: () => void): () => void {
  document.addEventListener('fullscreenchange', onStoreChange)
  return () => document.removeEventListener('fullscreenchange', onStoreChange)
}

// Support is also read through the store, so the server (false) and the client
// (true) agree during hydration instead of diverging at module load.
const noopSubscribe = () => () => {}
const getSupported = () => typeof document.documentElement.requestFullscreen === 'function'
const getServerFalse = () => false

export function useFullscreen<T extends Element>(ref: RefObject<T | null>): UseFullscreen {
  const supported = useSyncExternalStore(noopSubscribe, getSupported, getServerFalse)

  // The `!== null` check matters: before the ref attaches, both sides are null
  // and a plain comparison would report fullscreen on the first render.
  const getSnapshot = useCallback(
    () => ref.current !== null && document.fullscreenElement === ref.current,
    [ref],
  )

  const isFullscreen = useSyncExternalStore(subscribe, getSnapshot, getServerFalse)

  const enter = useCallback(async () => {
    const element = ref.current
    if (element && typeof element.requestFullscreen === 'function') {
      await element.requestFullscreen()
    }
  }, [ref])

  const exit = useCallback(async () => {
    if (document.fullscreenElement) await document.exitFullscreen()
  }, [])

  const toggle = useCallback(async () => {
    if (ref.current !== null && document.fullscreenElement === ref.current) await exit()
    else await enter()
  }, [ref, enter, exit])

  return useMemo(
    () => ({ supported, isFullscreen, enter, exit, toggle }),
    [supported, isFullscreen, enter, exit, toggle],
  )
}
