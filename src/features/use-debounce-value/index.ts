import { useEffect, useState } from 'react'

// Returns a copy of `value` that only updates after `delayMs` with no changes.
// Each change resets the timer; the cleanup cancels the pending update so rapid
// changes never emit intermediate values.
export function useDebounceValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(id)
  }, [value, delayMs])

  return debounced
}
