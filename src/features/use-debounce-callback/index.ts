import { useEffect, useMemo, useRef } from 'react'

export interface DebouncedFn<A extends unknown[]> {
  (...args: A): void
  cancel: () => void
}

// Returns a stable debounced wrapper of `callback`: each call resets a timer and
// the callback only runs after `delayMs` of silence. `cancel` drops a pending
// run. A ref always holds the latest callback, so changing it doesn't recreate
// the wrapper or lose a pending timer, the wrapper identity only changes when
// `delayMs` changes.
export function useDebounceCallback<A extends unknown[]>(
  callback: (...args: A) => void,
  delayMs: number,
): DebouncedFn<A> {
  const callbackRef = useRef(callback)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  // Drop any pending call when the component unmounts.
  useEffect(() => () => clearTimeout(timer.current), [])

  return useMemo(() => {
    const debounced = (...args: A) => {
      clearTimeout(timer.current)
      timer.current = setTimeout(() => callbackRef.current(...args), delayMs)
    }

    debounced.cancel = () => clearTimeout(timer.current)

    return debounced
  }, [delayMs])
}
