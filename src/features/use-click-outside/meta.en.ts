import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'Runs a callback when the user clicks outside a referenced element.',
  description: [
    'useClickOutside calls `handler` when a click or touch happens outside the element that `ref` points to. It listens to `pointerdown`, which covers mouse, touch and pen in a single event, and fires before the focus changes and before click handlers that stop propagation.',
    'It is the usual way to close popovers, dropdowns and menus. The handler can be inline: the useEventListener underneath never registers the listener again because of it.',
  ],
  parameters: {
    ref: 'Ref of the element that counts as "inside".',
    handler: 'Called when the press happens outside the element.',
  },
  returns: 'Returns nothing; keeps the listeners while mounted.',
  notes: [
    {
      title: 'pointerdown, not mousedown + touchstart',
      body: 'On a touch screen, the browser fires touchstart and then an emulated mousedown. Listening to both ran the handler twice. pointerdown unifies mouse, touch and pen in a single event.',
    },
    {
      title: 'Careful with portals',
      body: 'The check uses event.composedPath(), which also works inside shadow DOM. Content rendered in a portal (such as a menu outside the DOM of the ref) counts as "outside" and would close by itself. When the overlay uses a portal, point the ref to the portal node or check several refs before you call the handler.',
    },
  ],
}
