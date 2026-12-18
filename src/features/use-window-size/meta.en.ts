import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Width and height of the viewport, updated on resize. Shows the object snapshot trap and the solution with two calls.',
  description: [
    'useWindowSize returns the dimensions of the viewport and keeps them current as the window is resized. It is useful for layouts that depend on real measurements, not only on breakpoints: list virtualization, canvas, position math.',
    'It is the teaching example of the snapshot trap. The source (`innerWidth`/`innerHeight`) has synchronous getters, but returning `{ width, height }` straight from `getSnapshot` would create a new object on every read and loop forever. The fix: read each dimension as a primitive through `useSyncExternalStore` and build the object in the consumer with `useMemo`.',
  ],
  returns:
    'The current width and height of the viewport, in pixels. The reference of the object only changes when `width` or `height` change.',
  typeAliases: {
    WindowSize: {
      description: 'Shape of the return value.',
      fields: {
        width: 'Width of the viewport (`window.innerWidth`).',
        height: 'Height of the viewport (`window.innerHeight`).',
      },
    },
  },
  notes: [
    {
      title: 'The object snapshot trap',
      body: 'A single getSnapshot that returns { width, height } creates a new object on every call. useSyncExternalStore compares snapshots with Object.is, sees a different reference every time and renders forever, an infinite loop.',
    },
    {
      title: 'The solution: one call per primitive',
      body: 'One useSyncExternalStore call per primitive value. Numbers compare by value, so each store is stable. We build the object in the consumer with useMemo, with a stable reference that only changes when width or height really change.',
    },
    {
      title: 'Honest getServerSnapshot',
      body: 'There is no window on the server, so 0 is the honest sentinel for "unknown". The consumer can branch on it, for example by rendering nothing until a real measurement arrives.',
    },
  ],
}
