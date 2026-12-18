import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Follows the connectivity of the browser. The cleanest case of an external source: a boolean that only changes through events.',
  usage: `import { useOnline } from "@/hooks/use-online"

function ConnectionStatus() {
  const online = useOnline()

  return (
    <span role="status">
      {online ? "You are online" : "You are offline"}
    </span>
  )
}`,
  description: [
    'useOnline tells, at any moment, if the browser believes it is connected. It is the leanest example of a source outside React: a single boolean from `navigator.onLine`, with no parameters and nothing to configure.',
    'Underneath it uses `useSyncExternalStore`, the API React offers to read something that lives outside it. We subscribe to the `online` and `offline` events and read the flag again; no `useState` + `useEffect`, which would open the door to tearing and break on the server.',
  ],
  returns:
    '`true` when the browser is online, `false` when offline. Updates by itself when connectivity changes.',
  notes: [
    {
      title: 'Direct read',
      body: 'navigator.onLine is a synchronous getter, so getSnapshot reads straight from it. The online/offline events only say that something changed; the value always comes from the flag.',
    },
    {
      title: 'Stable subscribe',
      body: 'subscribe depends on no argument of the component, so it lives at module scope. A stable identity means useSyncExternalStore subscribes once and never binds the listeners again between renders.',
    },
    {
      title: 'Optimistic getServerSnapshot',
      body: 'There is no navigator on the server. The default is true: assuming the user is online avoids a flash of the "offline" banner during hydration, and the first read on the client corrects it if needed.',
    },
  ],
}
