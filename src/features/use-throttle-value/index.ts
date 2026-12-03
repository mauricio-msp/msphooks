import { useEffect, useRef, useState } from 'react'

// A throttled copy of `value`: it changes at most once per `intervalMs`. Rapid
// changes are coalesced, the latest value lands when the window elapses. Kept
// self-contained (no external timing helper) so it copies as a single file.
export function useThrottleValue<T>(value: T, intervalMs: number): T {
  const [throttled, setThrottled] = useState(value)
  const lastRun = useRef(Number.NEGATIVE_INFINITY)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    const elapsed = Date.now() - lastRun.current

    if (elapsed >= intervalMs) {
      lastRun.current = Date.now()
      setThrottled(value)
      return
    }

    timer.current = setTimeout(() => {
      lastRun.current = Date.now()
      setThrottled(value)
    }, intervalMs - elapsed)

    return () => clearTimeout(timer.current)
  }, [value, intervalMs])

  return throttled
}
