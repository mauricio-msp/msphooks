import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'

export interface UseSessionStorageOptions<T> {
  serializer?: (value: T) => string
  deserializer?: (raw: string) => T
}

export type SetValue<T> = (value: T | ((prev: T) => T)) => void

// sessionStorage is scoped to the tab and the native `storage` event never fires
// for it, so a custom in-tab event is the only notification channel needed.
const SESSION_STORAGE_EVENT = 'msp-hooks:session-storage'

// Storage can throw: Safari private mode, storage disabled by policy, sandboxed
// iframes (SecurityError) or a full quota on write. Reads fall back to null.
function read(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key)
  } catch {
    return null
  }
}

function notify(key: string) {
  window.dispatchEvent(new CustomEvent(SESSION_STORAGE_EVENT, { detail: key }))
}

// `sessionStorage` has a synchronous getter; every write dispatches the custom
// event so all consumers of the same key in this tab stay in sync.
export function useSessionStorage<T>(
  key: string,
  initialValue: T,
  options: UseSessionStorageOptions<T> = {},
): [T, SetValue<T>, () => void] {
  // Like useState, only the FIRST initialValue counts. An inline object or
  // array would otherwise produce a new value on every render.
  const [initial] = useState(initialValue)

  // Pass module-level functions (not inline arrows) so the parsed value keeps
  // its identity between renders. The JSON defaults are already stable.
  const { serializer = JSON.stringify, deserializer = JSON.parse } = options

  const subscribe = useCallback(
    (onChange: () => void) => {
      const onLocal = (event: Event) => {
        if ((event as CustomEvent<string>).detail === key) onChange()
      }

      window.addEventListener(SESSION_STORAGE_EVENT, onLocal)
      return () => window.removeEventListener(SESSION_STORAGE_EVENT, onLocal)
    },
    [key],
  )

  // The snapshot is the raw string (a stable primitive). Parsing inside
  // getSnapshot would return a new object on every call and loop.
  const getSnapshot = useCallback(() => read(key), [key])
  const getServerSnapshot = useCallback(() => null, [])

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const parse = useCallback(
    (value: string | null): T => {
      if (value === null) return initial
      try {
        return deserializer(value) as T
      } catch {
        return initial
      }
    },
    [initial, deserializer],
  )

  const value = useMemo(() => parse(raw), [parse, raw])

  const setValue = useCallback<SetValue<T>>(
    (next) => {
      const resolved = next instanceof Function ? next(parse(read(key))) : next
      try {
        window.sessionStorage.setItem(key, serializer(resolved))
      } catch {
        return // quota exceeded or storage unavailable: keep the current value
      }
      notify(key)
    },
    [key, parse, serializer],
  )

  const remove = useCallback(() => {
    try {
      window.sessionStorage.removeItem(key)
    } catch {
      return
    }
    notify(key)
  }, [key])

  return [value, setValue, remove]
}
