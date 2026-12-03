import { useState } from 'react'

// Returns the previous DISTINCT value of `value` (undefined until it first
// changes). It compares during render and stores the pair in state, the pattern
// the React docs recommend: no ref is read during render, so it stays correct
// under concurrent rendering and the React Compiler. Unrelated re-renders do not
// overwrite the previous value.
export function usePrevious<T>(value: T): T | undefined {
  const [current, setCurrent] = useState(value)
  const [previous, setPrevious] = useState<T | undefined>(undefined)

  if (!Object.is(value, current)) {
    setPrevious(current)
    setCurrent(value)
  }

  return previous
}
