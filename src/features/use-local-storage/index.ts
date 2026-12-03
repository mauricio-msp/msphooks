import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'

export interface UseLocalStorageOptions<T> {
  serializer?: (value: T) => string
  deserializer?: (raw: string) => T
}

export type SetValue<T> = (value: T | ((prev: T) => T)) => void

// The native `storage` event only fires in OTHER tabs. To keep the current tab
// in sync after its own writes, the hook also dispatches a custom event.
const LOCAL_STORAGE_EVENT = 'msp-hooks:local-storage'

// Storage can throw: Safari private mode, storage disabled by policy, sandboxed
// iframes (SecurityError) or a full quota on write. Reads fall back to null.
function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function notify(key: string) {
  window.dispatchEvent(new CustomEvent(LOCAL_STORAGE_EVENT, { detail: key }))
}

// `localStorage` has a synchronous getter and emits `storage` across tabs. One
// write notifies three audiences: other tabs (native event), this tab (custom
// event) and React (the store).
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: UseLocalStorageOptions<T> = {},
): [T, SetValue<T>, () => void] {
  // Like useState, only the FIRST initialValue counts. An inline object or
  // array would otherwise produce a new value on every render.
  const [initial] = useState(initialValue)

  // Pass module-level functions (not inline arrows) so the parsed value keeps
  // its identity between renders. The JSON defaults are already stable.
  const { serializer = JSON.stringify, deserializer = JSON.parse } = options

  const subscribe = useCallback(
    (onChange: () => void) => {
      const onStorage = (event: StorageEvent) => {
        // event.key === null happens on storage.clear(); react to that too.
        if (event.key === key || event.key === null) onChange()
      }
      const onLocal = (event: Event) => {
        if ((event as CustomEvent<string>).detail === key) onChange()
      }

      window.addEventListener('storage', onStorage)
      window.addEventListener(LOCAL_STORAGE_EVENT, onLocal)

      return () => {
        window.removeEventListener('storage', onStorage)
        window.removeEventListener(LOCAL_STORAGE_EVENT, onLocal)
      }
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
        window.localStorage.setItem(key, serializer(resolved))
      } catch {
        return // quota exceeded or storage unavailable: keep the current value
      }
      notify(key)
    },
    [key, parse, serializer],
  )

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      return
    }
    notify(key)
  }, [key])

  return [value, setValue, remove]
}
