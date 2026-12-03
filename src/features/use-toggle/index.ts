import { useCallback, useState } from 'react'

export type Toggle = (next?: boolean) => void

export function useToggle(initialValue = false): [boolean, Toggle] {
  const [value, setValue] = useState(initialValue)

  // Pass a boolean to set explicitly, or nothing to flip. useCallback keeps the
  // setter referentially stable across renders.
  const toggle = useCallback<Toggle>((next) => {
    setValue((prev) => (typeof next === 'boolean' ? next : !prev))
  }, [])

  return [value, toggle]
}
