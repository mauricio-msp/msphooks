import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'The scroll position of the window ({ x, y }), updated on the scroll event.',
  usage: `import { useWindowScroll } from "@/hooks/use-window-scroll"

function BackToTop() {
  const { y } = useWindowScroll()
  if (y < 400) return null
  return <button onClick={() => window.scrollTo({ top: 0 })}>Top</button>
}`,
  description: [
    'useWindowScroll returns the scroll position of the window as `{ x, y }`. `scrollX`/`scrollY` are synchronous getters that change on the `scroll` event (registered as `passive` so it does not block scrolling).',
    'There are two values, so each one is a separate `useSyncExternalStore` (primitives) and the object is built in `useMemo`, the same care useWindowSize takes against the "new object on every getSnapshot" loop.',
    'The performance detail: `scroll` fires much faster than the repaint. The notification is grouped by `requestAnimationFrame`, so React reads the snapshot at most once per frame; without that, updating the state on every scrolled pixel becomes a bottleneck.',
  ],
  returns:
    'An `{ x, y }` object with the current position. Its reference only changes when x or y change.',
  typeAliases: {
    ScrollPosition: {
      description: 'The scroll position.',
      fields: {
        x: 'Horizontal scroll in px (`window.scrollX`).',
        y: 'Vertical scroll in px (`window.scrollY`).',
      },
    },
  },
  notes: [
    {
      title: 'Grouped by requestAnimationFrame',
      body: 'The scroll event can fire many times per frame. subscribe schedules a single requestAnimationFrame per burst and only then calls onStoreChange, so React reads the snapshot once per repaint, not on every pixel. That is what avoids the bottleneck of constant renders.',
    },
    {
      title: 'Passive listener',
      body: 'scroll is registered with { passive: true }: the handler never calls preventDefault, so the browser scrolls without waiting for JS, which is smoother.',
    },
    {
      title: 'One store per axis',
      body: 'x and y are read by separate stores (primitives) and combined in useMemo, which avoids the loop of a new object on every getSnapshot.',
    },
  ],
}
