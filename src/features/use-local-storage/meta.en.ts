import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'State saved in localStorage, in sync between tabs. Generic and typed, with a configurable serializer.',
  description: [
    'useLocalStorage is a `useState` that persists in `localStorage` and stays in sync between tabs. The API mirrors `useState`: a `[value, setValue]` tuple, with a setter that accepts a value or a `(prev) => next` function.',
    'It is built on `useSyncExternalStore`, `useCallback` and `useMemo`. The subtle part: the snapshot is the raw string of the storage (a stable primitive) and it is parsed only once, in `useMemo`; returning the parsed object straight from `getSnapshot` would loop. Each write notifies three audiences: other tabs (the `storage` event), the current tab (a `CustomEvent`) and React.',
  ],
  parameters: {
    key: 'The key used in `localStorage`.',
    initialValue:
      'Value used when the key does not exist (and on the server). As in `useState`, only the first value counts, so an inline object has no effect.',
    options: 'Custom serializers. Use module functions, not inline arrow functions.',
  },
  returns:
    'A tuple: the current value, a setter that accepts a value or a `(prev) => next` function, and `remove`, which deletes the key and goes back to `initialValue`.',
  typeAliases: {
    'UseLocalStorageOptions<T>': {
      description: 'Serialization options.',
      fields: {
        serializer: 'Turns the value into a string before it is saved.',
        deserializer: 'Turns the string that was read back into the value.',
      },
    },
  },
  notes: [
    {
      title: 'Storage can throw',
      body: 'getItem and setItem throw in Safari private mode, with storage disabled by policy, in sandboxed iframes (SecurityError) and with a full quota (QuotaExceededError). The hook handles both: a failed read becomes initialValue and a failed write keeps the current value, without taking the tree down.',
    },
    {
      title: 'The snapshot is the raw string, not the object',
      body: 'Parsing JSON inside getSnapshot would create a new object on every call, Object.is would see a new reference and it would loop forever. That is why the snapshot is the raw string (a stable primitive) and it is parsed once, in the useMemo of the consumer.',
    },
    {
      title: 'Three audiences per write',
      body: 'The native storage event only fires in OTHER tabs. To keep the current tab in sync after its own write, we dispatch a CustomEvent. So one write notifies: other tabs (native event), this tab (custom event) and React (the store).',
    },
    {
      title: 'subscribe memoized by key',
      body: 'subscribe filters the events by key, so it depends on key and MUST be memoized by it. An unstable identity would subscribe again on every render, the same principle as in useMediaQuery.',
    },
  ],
}
