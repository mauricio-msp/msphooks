import type { RefObject } from 'react'
import { useEffect, useMemo, useRef } from 'react'

export interface ThrottledFn<A extends unknown[]> {
  (...args: A): void
  cancel: () => void
}

interface ThrottleState<A extends unknown[]> {
  callback: (...args: A) => void
  lastRun: number
  timer: ReturnType<typeof setTimeout> | undefined
  lastArgs: A | null
}

// Leading + trailing throttle. The ref is only read inside the returned wrapper,
// so nothing here touches it during render.
function createThrottled<A extends unknown[]>(
  ref: RefObject<ThrottleState<A>>,
  intervalMs: number,
): ThrottledFn<A> {
  const run = (args: A) => {
    ref.current.lastRun = Date.now()
    ref.current.callback(...args)
  }

  const throttled = (...args: A) => {
    ref.current.lastArgs = args
    const elapsed = Date.now() - ref.current.lastRun

    if (elapsed >= intervalMs) {
      clearTimeout(ref.current.timer)
      ref.current.timer = undefined
      run(args)
    } else if (ref.current.timer === undefined) {
      // Schedule the trailing call for the end of the current window.
      ref.current.timer = setTimeout(() => {
        ref.current.timer = undefined
        if (ref.current.lastArgs) run(ref.current.lastArgs)
      }, intervalMs - elapsed)
    }
  }

  throttled.cancel = () => {
    clearTimeout(ref.current.timer)
    ref.current.timer = undefined
  }

  return throttled
}

// Returns a stable throttled wrapper of `callback`. The first call runs
// immediately (leading edge); further calls are capped to once per `intervalMs`,
// and the most recent call within a window runs when the window ends (trailing
// edge). The latest callback is always used; the wrapper identity only changes
// with `intervalMs`.
export function useThrottleCallback<A extends unknown[]>(
  callback: (...args: A) => void,
  intervalMs: number,
): ThrottledFn<A> {
  const state = useRef<ThrottleState<A>>({
    callback,
    lastRun: Number.NEGATIVE_INFINITY,
    timer: undefined,
    lastArgs: null,
  })

  useEffect(() => {
    state.current.callback = callback
  }, [callback])

  useEffect(() => {
    const box = state.current
    return () => clearTimeout(box.timer)
  }, [])

  // The factory only reads the ref inside the wrapper it returns, never here.
  // oxlint-disable-next-line react/refs
  return useMemo(() => createThrottled(state, intervalMs), [intervalMs])
}
