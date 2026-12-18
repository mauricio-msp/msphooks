import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Adds an event listener (window, document or an element through a ref) with automatic cleanup and a handler that is always current.',
  usage: `import { useRef } from "react"
import { useEventListener } from "@/hooks/use-event-listener"

function Component() {
  // window (default target)
  useEventListener("keydown", (e) => console.log(e.key))

  // element through a ref
  const ref = useRef<HTMLDivElement>(null)
  useEventListener("click", (e) => console.log(e), ref)
}`,
  description: [
    'useEventListener puts the addEventListener/removeEventListener pattern in one place: you pass the event type and a handler, and the cleanup happens on unmount. Typed overloads cover `window` (the default target), `document` and `HTMLElement` elements through a ref, so the event already has the right type.',
    'The detail that avoids common bugs: the handler goes through `useEffectEvent`. An inline function (with a new identity on every render) does **not** register the listener again, and the version that runs is always the latest. An inline options object does not register it again either: the effect depends on `capture`, `passive` and `once`, not on the reference of the object. It is the base of DOM hooks such as useClickOutside.',
  ],
  parameters: {
    type: 'The name of the event (such as `"click"` or `"keydown"`).',
    handler: 'Called on every event; the latest version is always used.',
    target: 'Optional. Ref of the target; uses `window` when omitted.',
    options:
      'Optional. Can be inline: only changes in `capture`, `passive` or `once` register it again.',
  },
  returns: 'Returns nothing; keeps the listener while mounted.',
  notes: [
    {
      title: 'Handler through useEffectEvent',
      body: 'useEffectEvent (React 19.2+) replaces the old pattern of keeping the handler in a ref updated by an effect. The listener is registered once and always calls the latest handler, whatever its identity.',
    },
    {
      title: 'window by default, or a ref',
      body: 'Without the third argument, it listens on window. With a ref (document or element), it listens there. The third argument is detected at runtime: if it has `current`, it is the target; if not, it is the options.',
    },
  ],
}
