import { useCallback, useSyncExternalStore } from 'react'

export interface UseMediaQueryOptions {
  /**
   * Value to return on the server and before the first client read.
   * Pick an honest default for the query (e.g. `false` for `prefers-*`).
   */
  defaultValue?: boolean
}

// `matchMedia`: `mql.matches` is a synchronous getter that also
// emits `change`. Read it in getSnapshot, stay in sync via the `change` event.
export function useMediaQuery(
  query: string,
  { defaultValue = false }: UseMediaQueryOptions = {},
): boolean {
  // subscribe closes over `query`, so it MUST be memoized by it, an unstable
  // subscribe would re-bind the listener every render (correctness, not perf).
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onStoreChange)
      return () => mql.removeEventListener('change', onStoreChange)
    },
    [query],
  )

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query])

  // No matchMedia on the server: the caller's declared default.
  const getServerSnapshot = useCallback(() => defaultValue, [defaultValue])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
