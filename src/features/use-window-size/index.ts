import { useMemo, useSyncExternalStore } from 'react'

export interface WindowSize {
  width: number
  height: number
}

// `innerWidth`/`innerHeight` are synchronous getters that change
// on `resize`. One module-level subscription covers both values.
function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener('resize', onStoreChange)
  return () => window.removeEventListener('resize', onStoreChange)
}

function getWidth(): number {
  return window.innerWidth
}

function getHeight(): number {
  return window.innerHeight
}

// No window on the server: 0 is the "unknown" sentinel consumers can branch on.
function getServerWidth(): number {
  return 0
}

function getServerHeight(): number {
  return 0
}

export function useWindowSize(): WindowSize {
  // One store per PRIMITIVE: a single getSnapshot returning `{ width, height }`
  // would build a new object each call and loop forever (Object.is). Numbers are
  // stable; the object is assembled once in useMemo.
  const width = useSyncExternalStore(subscribe, getWidth, getServerWidth)
  const height = useSyncExternalStore(subscribe, getHeight, getServerHeight)

  return useMemo(() => ({ width, height }), [width, height])
}
