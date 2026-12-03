import { useEffect, useState } from 'react'

export interface Size {
  width: number
  height: number
}

export interface UseResizeObserverReturn {
  /** Callback ref to attach to the observed element: `<div ref={ref} />`. */
  ref: (node: Element | null) => void
  /** Content-box size, or undefined before the first measurement. */
  size: Size | undefined
}

// Tracks an element's content-box size with a ResizeObserver. A callback ref
// (instead of a RefObject) means elements that mount later, or get swapped, are
// picked up too. State only updates when the size actually changes.
export function useResizeObserver(): UseResizeObserverReturn {
  const [node, setNode] = useState<Element | null>(null)
  const [size, setSize] = useState<Size | undefined>(undefined)

  useEffect(() => {
    if (!node || typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return

      const { width, height } = entry.contentRect
      // Keep the same reference when nothing changed so React bails out.
      setSize((prev) =>
        prev?.width === width && prev?.height === height ? prev : { width, height },
      )
    })

    observer.observe(node)
    return () => observer.disconnect()
  }, [node])

  return { ref: setNode, size }
}
