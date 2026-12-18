import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Tells if an element is visible in the viewport, through IntersectionObserver. Returns a ref to attach.',
  description: [
    'useIntersectionObserver tells when an element enters or leaves the viewport (or a `root`). It returns a **callback ref** to attach (`<div ref={ref} />`), the `isIntersecting` boolean and the raw `entry`. It is the base of lazy-loaded images, infinite scroll and "reveal on scroll" animations.',
    'The `freezeOnceVisible` option makes the observer stop as soon as the element appears, which is ideal to load something only once. `threshold` accepts a number or an array; a stable key keeps an inline array from recreating the observer on every render.',
  ],
  returns: '`{ ref, isIntersecting, entry }`; attach `ref` to the observed element.',
  typeAliases: {
    UseIntersectionObserverOptions: {
      description: 'Options of the observer.',
      fields: {
        root: 'Root (default: viewport).',
        rootMargin: 'Margin of the root (CSS).',
        threshold: 'Visible fraction that triggers it.',
        freezeOnceVisible: 'Stops observing once visible.',
      },
    },
    UseIntersectionObserverReturn: {
      description: 'What the hook returns.',
      fields: {
        ref: 'Callback ref to attach.',
        isIntersecting: 'Whether it is visible.',
        entry: 'Raw entry of the observer.',
      },
    },
  },
  notes: [
    {
      title: 'Callback ref',
      body: 'We return `ref` as a function (callback ref) instead of a RefObject: attaching `ref={ref}` stores the node in state, so the observer connects again if the element mounts later. It is more robust than relying on ref.current in an effect.',
    },
    {
      title: 'freezeOnceVisible',
      body: 'For lazy loading and reveal on scroll you almost always want to react only to the FIRST appearance. freezeOnceVisible disconnects the observer after isIntersecting becomes true: less work and no flicker.',
    },
  ],
}
