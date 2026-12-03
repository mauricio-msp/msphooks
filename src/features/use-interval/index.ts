import { useEffect, useEffectEvent } from 'react'

// Runs `callback` every `delayMs`. Pass `delayMs === null` to pause. The
// callback is an Effect Event: an inline function always runs with the latest
// props and state, and only a change in `delayMs` reschedules the interval.
export function useInterval(callback: () => void, delayMs: number | null): void {
  const onTick = useEffectEvent(callback)

  useEffect(() => {
    if (delayMs === null) return

    const id = setInterval(() => onTick(), delayMs)
    return () => clearInterval(id)
  }, [delayMs])
}
