import type { RefObject } from 'react'
import { useEffect, useEffectEvent } from 'react'

// Attach an event listener to window (default), document, or an element via ref,
// with cleanup handled. The handler is wrapped in useEffectEvent: it always sees
// the latest props and state, and an inline function never re-binds the listener.

// window (default target)
export function useEventListener<K extends keyof WindowEventMap>(
  type: K,
  handler: (event: WindowEventMap[K]) => void,
  options?: boolean | AddEventListenerOptions,
): void

// document via ref
export function useEventListener<K extends keyof DocumentEventMap>(
  type: K,
  handler: (event: DocumentEventMap[K]) => void,
  target: RefObject<Document | null>,
  options?: boolean | AddEventListenerOptions,
): void

// HTMLElement via ref
export function useEventListener<T extends HTMLElement, K extends keyof HTMLElementEventMap>(
  type: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  target: RefObject<T | null>,
  options?: boolean | AddEventListenerOptions,
): void

export function useEventListener(
  type: string,
  handler: (event: Event) => void,
  targetOrOptions?: RefObject<EventTarget | null> | boolean | AddEventListenerOptions,
  maybeOptions?: boolean | AddEventListenerOptions,
): void {
  const onEvent = useEffectEvent((event: Event) => handler(event))

  // The third argument is either a ref (a target) or the options.
  const targetIsRef =
    typeof targetOrOptions === 'object' && targetOrOptions !== null && 'current' in targetOrOptions
  const target = targetIsRef ? (targetOrOptions as RefObject<EventTarget | null>) : null
  const options = (targetIsRef ? maybeOptions : targetOrOptions) as
    | boolean
    | AddEventListenerOptions
    | undefined

  // Depend on the option VALUES, not the object: an inline `{ passive: true }`
  // is a new object every render and would re-bind the listener each time.
  const capture = typeof options === 'boolean' ? options : (options?.capture ?? false)
  const passive = typeof options === 'object' ? options.passive : undefined
  const once = typeof options === 'object' ? options.once : undefined

  useEffect(() => {
    const element: EventTarget | null = target ? target.current : window

    if (!element) return

    const listener = (event: Event) => onEvent(event)
    element.addEventListener(type, listener, { capture, passive, once })

    return () => element.removeEventListener(type, listener, { capture })
  }, [type, target, capture, passive, once])
}
