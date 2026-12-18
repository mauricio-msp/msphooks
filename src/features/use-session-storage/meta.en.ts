import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'State saved in sessionStorage, per tab, gone when the tab closes. Same API as useLocalStorage, without sync between tabs.',
  usage: `import { useSessionStorage } from "@/hooks/use-session-storage"

function Wizard() {
  const [step, setStep] = useSessionStorage("wizard:step", 1)

  return <button onClick={() => setStep((s) => s + 1)}>Step {step}</button>
}`,
  description: [
    'useSessionStorage is the twin of `useLocalStorage` for `sessionStorage`: the same `[value, setValue]` shape, but the state lives only in that tab and disappears when it closes. Good for short-lived flow state, such as the step of a wizard or the draft of a form.',
    'The technical difference matters: the native `storage` event NEVER fires for `sessionStorage`. So the only notification is a `CustomEvent` dispatched in the tab itself on every write. The rest of the pattern is the same: the snapshot is the raw string and it is parsed in `useMemo`.',
  ],
  parameters: {
    key: 'The key used in `sessionStorage`.',
    initialValue: 'Value used while the key does not exist (and as a fallback on the server).',
    options: 'Custom serializers. Use module functions, not inline arrow functions.',
  },
  returns:
    'A tuple: the current value, a setter that accepts a value or a `(prev) => next` function, and `remove`, which deletes the key and goes back to `initialValue`.',
  typeAliases: {
    'UseSessionStorageOptions<T>': {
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
      title: 'The native storage event does NOT fire for sessionStorage',
      body: 'sessionStorage belongs to one tab and the native storage event never fires for it (not between tabs, not in the tab itself). That is why the only notification channel here is the same-tab CustomEvent, a real difference from useLocalStorage.',
    },
    {
      title: 'Same snapshot pattern',
      body: 'As in useLocalStorage, the snapshot is the raw string (a stable primitive) and it is parsed once in useMemo, never a new object in getSnapshot.',
    },
  ],
}
