import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'The current fragment (#hash) of the URL, updated on the hashchange event.',
  usage: `import { useHash } from "@/hooks/use-hash"

function ActiveSection() {
  const hash = useHash()
  return <span>Section: {hash || "#top"}</span>
}`,
  description: [
    'useHash returns the fragment of the URL (`window.location.hash`, including the `#`). getSnapshot reads `location.hash` directly, and the browser fires `hashchange` on `window` when the fragment changes, which is useful for anchor navigation or light routing based on the hash.',
    'It is read-only; to change it, write to `window.location.hash`, which fires the event and updates the hook. On the server, `getServerSnapshot` returns an empty string.',
  ],
  returns: 'The current hash (with `#`), or an empty string when there is no fragment.',
  notes: [
    {
      title: 'Reads, does not write',
      body: 'The hook only reads the hash. Writing to window.location.hash fires hashchange, which comes back through subscribe and updates the value, so there is a single source of truth (the URL).',
    },
    {
      title: 'Only hashchange, not pushState',
      body: 'hashchange only fires on real changes of the fragment (#). Navigations through history.pushState/replaceState that change the path do NOT fire the event; to react to those, use the router. The scope here is the hash, on purpose.',
    },
  ],
}
