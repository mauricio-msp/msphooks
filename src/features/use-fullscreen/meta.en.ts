import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Full screen state of an element through the Fullscreen API, with a reactive isFullscreen and stable enter/exit/toggle commands outside the snapshot.',
  usage: `import { useRef } from "react"
import { useFullscreen } from "@/hooks/use-fullscreen"

function Player() {
  const ref = useRef<HTMLDivElement>(null)
  const { isFullscreen, toggle } = useFullscreen(ref)

  return (
    <div ref={ref}>
      <button onClick={() => toggle()}>{isFullscreen ? "Exit" : "Full screen"}</button>
    </div>
  )
}`,
  description: [
    'useFullscreen controls the full screen state of a referenced element. `isFullscreen` tells if that element is the current `document.fullscreenElement`, and `enter`/`exit`/`toggle` are the commands.',
    '`document.fullscreenElement` is a synchronous getter that changes on the `fullscreenchange` event. The value we need is a **primitive boolean**, so there is no object snapshot trap: one `useSyncExternalStore` call that reads the boolean is enough, with no manual store.',
    'The hook makes one distinction clear: `isFullscreen` is **state** (part of the snapshot), while `enter`/`exit`/`toggle` are **commands**, stable methods (`useCallback`) outside the snapshot. Mixing commands and state is a common mistake; here they are separate on purpose.',
  ],
  parameters: { ref: 'Ref of the element that should go full screen.' },
  returns: '`{ supported, isFullscreen, enter, exit, toggle }`.',
  typeAliases: {
    UseFullscreen: {
      description: 'What the hook returns.',
      fields: {
        supported: 'Whether the Fullscreen API exists. `false` on the server and during hydration.',
        isFullscreen: 'True when the referenced element is the current fullscreenElement.',
        enter: 'Asks for full screen for the element.',
        exit: 'Leaves full screen, if active.',
        toggle: 'Enters when outside, leaves when inside.',
      },
    },
  },
  notes: [
    {
      title: 'The null === null bug',
      body: 'Before the ref is attached, ref.current is null, and outside full screen document.fullscreenElement is null too. A direct comparison gave true on the first render. getSnapshot now requires ref.current !== null.',
    },
    {
      title: 'Support read through the store',
      body: 'Computing supported when the module loads gives false on the server and true on the client, and hydration diverges. Reading it through useSyncExternalStore with getServerSnapshot false solves it: the server and hydration agree, and the real value arrives right after.',
    },
    {
      title: 'A primitive boolean',
      body: 'isFullscreen is read from document.fullscreenElement === ref.current in getSnapshot; the fullscreenchange event keeps React in sync. A boolean is stable: no manual store, no loop caused by Object.is.',
    },
    {
      title: 'State vs command',
      body: 'isFullscreen is state and is part of the snapshot. enter/exit/toggle are commands: stable methods (useCallback) outside the snapshot. The lesson is in that split: a command is not reactive state.',
    },
    {
      title: 'Promises of the API',
      body: 'requestFullscreen/exitFullscreen are async and can reject (no user gesture, permissions policy). enter/exit return the promise for the caller to handle; isFullscreen is updated by the event, not by the promise.',
    },
  ],
}
