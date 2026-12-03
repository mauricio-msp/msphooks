import { useEffect, useRef, useState } from 'react'

export interface UseIdleOptions {
  /** Activity events that reset the idle timer. */
  events?: (keyof WindowEventMap)[]
  /** Initial idle state, before any timer elapses. Default `false`. */
  initialState?: boolean
}

// Events that, when fired, mean the user is still around.
const DEFAULT_EVENTS: (keyof WindowEventMap)[] = [
  'mousemove',
  'mousedown',
  'keydown',
  'touchstart',
  'scroll',
  'wheel',
]

// Reports `true` once the user has been inactive for `timeoutMs`, and flips back
// to `false` on the next activity event. Useful for auto-pausing, dimming, or
// signing out idle sessions. SSR-safe: the listeners live in an effect, so the
// server (and first render) just returns `initialState`.
export function useIdle(timeoutMs: number, options: UseIdleOptions = {}): boolean {
  const { events = DEFAULT_EVENTS, initialState = false } = options
  const [idle, setIdle] = useState(initialState)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // Depend on a string key, not the array: an inline array is new every render
  // and would re-bind every listener. The effect rebuilds the list from the key.
  const eventsKey = events.join(',')

  useEffect(() => {
    const eventList = eventsKey.split(',') as (keyof WindowEventMap)[]

    const startTimer = () => {
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setIdle(true), timeoutMs)
    }

    const onActivity = () => {
      setIdle(false)
      startTimer()
    }

    for (const event of eventList) {
      window.addEventListener(event, onActivity, { passive: true })
    }

    // Start counting down from mount: with no activity, idle flips after timeoutMs.
    startTimer()

    return () => {
      clearTimeout(timer.current)
      for (const event of eventList) {
        window.removeEventListener(event, onActivity)
      }
    }
  }, [timeoutMs, eventsKey])

  return idle
}
