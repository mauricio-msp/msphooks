import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Knows if the tab is visible or hidden. Useful to pause animations, polling or video when the user leaves the page.',
  description: [
    'useDocumentVisibility tells if the tab is visible or hidden, and follows the `visibilitychange` event. Use it to pause expensive work when the user leaves the page: polling, animations, video, socket reconnections.',
    'It is a simple hook: `document.visibilityState` is a synchronous getter and the snapshot is a string, a primitive that is stable by value. It needs no cache and no `useMemo`, only `useSyncExternalStore` with a `subscribe` at module scope.',
  ],
  returns: 'The current visibility state of the document.',
  notes: [
    {
      title: 'Primitive snapshot',
      body: 'document.visibilityState is a synchronous getter that changes on the visibilitychange event. The snapshot is a string, stable by value, with no need for a cache or useMemo.',
    },
    {
      title: 'Stable subscribe',
      body: 'With no arguments from the component, subscribe lives at module scope: it subscribes to visibilitychange only once.',
    },
    {
      title: 'Optimistic getServerSnapshot',
      body: "There is no document on the server, so 'visible' is the honest default: the page renders as visible and corrects itself on the client if needed.",
    },
  ],
}
