import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'The size (content-box) of an element through ResizeObserver, updated when it changes.',
  description: [
    'useResizeObserver watches the size of the content-box of an element and returns `{ width, height }`, updating only when the size really changes. It is the right way to build components that react to their own size (container queries in JS, responsive charts, adaptive layouts) without listening to `resize` on the whole window.',
    'It returns a callback ref to attach to the element. Unlike a `RefObject`, it also works when the element appears later (conditional rendering) or is replaced by another. It returns `undefined` until the first measurement and disconnects the observer on unmount.',
  ],
  returns: '`{ ref, size }`: the callback ref and the measured size.',
  typeAliases: {
    UseResizeObserverReturn: {
      description: 'What the hook returns.',
      fields: {
        ref: 'Callback ref to attach to the element: `<div ref={ref} />`.',
        size: 'Size of the content-box, or `undefined` before the first measurement.',
      },
    },
    Size: {
      description: 'Dimensions of the content-box.',
      fields: { width: 'Width in px.', height: 'Height in px.' },
    },
  },
  notes: [
    {
      title: 'Callback ref instead of RefObject',
      body: 'With a RefObject, the effect runs once and never notices if the element only appears later. The callback ref keeps the node in state: when the element changes, the observer is recreated. It has the same shape as useIntersectionObserver.',
    },
    {
      title: 'Scoped to the element, not global',
      body: 'One ResizeObserver per ref, created in the effect and disconnected on unmount. Unlike hooks with a global source (useWindowSize), the state here belongs to the component, so useState is the fit, not useSyncExternalStore.',
    },
    {
      title: 'Updates only on change',
      body: 'The observer only fires when the size changes, so setState (and the render) happens exactly when needed, with no polling.',
    },
  ],
}
