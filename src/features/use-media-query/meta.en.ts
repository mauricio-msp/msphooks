import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Evaluates a media query and renders again when it changes. Base for accessibility: prefers-reduced-motion, prefers-color-scheme, breakpoints.',
  description: [
    'useMediaQuery evaluates a CSS media query inside React and renders the component again whenever the result changes. It is the base of almost every responsive or accessibility decision on the client: breakpoints, `prefers-reduced-motion`, `prefers-color-scheme`, screen orientation.',
    'It is built on `useSyncExternalStore` and `useCallback`. `matchMedia` gives a `MediaQueryList` with a synchronous getter (`matches`) and a `change` event; we read the getter in the snapshot and subscribe to the event. `useCallback` memoizes `subscribe` by `query`; without it, the subscription would flicker on every render and could miss changes.',
  ],
  parameters: {
    query: 'The media query to watch, such as `(min-width: 768px)`.',
    options: 'Behavior options, mainly for server rendering.',
  },
  returns: '`true` if the query matches right now, `false` otherwise.',
  typeAliases: {
    UseMediaQueryOptions: {
      description: 'Options of the hook.',
      fields: {
        defaultValue:
          'Value returned on the server and before the first read on the client, where `matchMedia` does not exist.',
      },
    },
  },
  notes: [
    {
      title: 'System preferences',
      body: 'Theme, motion and contrast of the system come straight from here: useMediaQuery("(prefers-color-scheme: dark)") or useMediaQuery("(prefers-reduced-motion: reduce)"). There is no need for a hook for each one.',
    },
    {
      title: 'Direct read',
      body: 'mql.matches is a synchronous getter that we can read at any time, and matchMedia also emits the change event. We read the current value in getSnapshot and stay in sync by subscribing to change.',
    },
    {
      title: 'useCallback is correctness, not optimization',
      body: 'subscribe captures query in its closure, so it MUST be memoized by query. If its identity changed on every render, useSyncExternalStore would destroy the old listener and create a new one each time, a flickering subscription that can miss changes. useCallback ties the identity to the only thing it depends on.',
    },
    {
      title: 'Configurable getServerSnapshot',
      body: 'There is no matchMedia on the server. We return the defaultValue declared by the caller, an honest default per query (such as false for prefers-*).',
    },
  ],
}
