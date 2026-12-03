import { useEffect, useState } from 'react'

export interface UseIntersectionObserverOptions {
  root?: Element | Document | null
  rootMargin?: string
  threshold?: number | number[]
  /** Once the element becomes visible, stop observing and keep `isIntersecting` true. */
  freezeOnceVisible?: boolean
  /**
   * Value reported before the first observer callback. Set to `true` on the
   * server when the element is known to be visible so SSR markup matches the
   * client and hydration doesn't flicker.
   */
  initialIsIntersecting?: boolean
}

export interface UseIntersectionObserverReturn {
  /** Callback ref to attach to the observed element: `<div ref={ref} />`. */
  ref: (node: Element | null) => void
  isIntersecting: boolean
  entry?: IntersectionObserverEntry
}

// Reports whether an element is in the viewport (or a root), via
// IntersectionObserver. Returns a callback ref to attach plus `isIntersecting`
// and the raw entry, handy for lazy-loading, infinite scroll and reveal-on-scroll.
export function useIntersectionObserver({
  root = null,
  rootMargin = '0px',
  threshold = 0,
  freezeOnceVisible = false,
  initialIsIntersecting = false,
}: UseIntersectionObserverOptions = {}): UseIntersectionObserverReturn {
  const [node, setNode] = useState<Element | null>(null)
  const [entry, setEntry] = useState<IntersectionObserverEntry>()

  // Fall back to the initial value until the observer delivers the first entry.
  const isIntersecting = entry?.isIntersecting ?? initialIsIntersecting
  const frozen = isIntersecting && freezeOnceVisible
  const thresholdKey = Array.isArray(threshold) ? threshold.join(',') : String(threshold)

  // Depend on a string key, not the threshold array: an inline array would
  // recreate the observer every render. The effect rebuilds it from the key.
  useEffect(() => {
    if (!node || frozen || typeof IntersectionObserver === 'undefined') return

    const thresholds = thresholdKey.split(',').map(Number)

    const observer = new IntersectionObserver(
      (entries) => {
        const next = entries[0]
        if (next) setEntry(next)
      },
      { root, rootMargin, threshold: thresholds },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, root, rootMargin, thresholdKey, frozen])

  return { ref: setNode, isIntersecting, entry }
}
