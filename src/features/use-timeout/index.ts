import { useEffect, useEffectEvent } from 'react'

// Runs `callback` once, `delayMs` after the delay is set. Pass `delayMs === null`
// to cancel. Like useInterval, the callback is an Effect Event, so an inline
// function never reschedules the timer: only a change in `delayMs` does.
export function useTimeout(callback: () => void, delayMs: number | null): void {
  const onTimeout = useEffectEvent(callback)

  useEffect(() => {
    if (delayMs === null) return

    const id = setTimeout(() => onTimeout(), delayMs)
    return () => clearTimeout(id)
  }, [delayMs])
}
