import { useMemo, useSyncExternalStore } from 'react'

export interface ScrollPosition {
  x: number
  y: number
}

// scrollX/scrollY are synchronous getters. `scroll` fires far more often than the
// screen repaints, so we coalesce notifications to one per animation frame (one
// snapshot read per paint, not per pixel). The listener is `passive`.
function subscribe(onStoreChange: () => void): () => void {
  let frame = 0

  const onScroll = () => {
    if (frame !== 0) return

    frame = requestAnimationFrame(() => {
      frame = 0
      onStoreChange()
    })
  }

  window.addEventListener('scroll', onScroll, { passive: true })

  return () => {
    if (frame !== 0) cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
  }
}

const getX = () => window.scrollX
const getY = () => window.scrollY
const getServer = () => 0

export function useWindowScroll(): ScrollPosition {
  const x = useSyncExternalStore(subscribe, getX, getServer)
  const y = useSyncExternalStore(subscribe, getY, getServer)

  return useMemo(() => ({ x, y }), [x, y])
}
