import type { RefObject } from 'react'
import { useEventListener } from '@/features/use-event-listener'

// Calls `handler` when a press lands outside the referenced element. Listens on
// `pointerdown`, which covers mouse, touch and pen in one event (listening to
// mousedown + touchstart fires twice on touch screens). `composedPath` keeps it
// correct when the target lives inside a shadow root.
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: (event: PointerEvent) => void,
): void {
  useEventListener('pointerdown', (event) => {
    const el = ref.current
    if (!el || event.composedPath().includes(el)) return
    handler(event)
  })
}
