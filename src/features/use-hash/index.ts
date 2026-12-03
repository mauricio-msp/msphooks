import { useSyncExternalStore } from 'react'

// `location.hash` is read directly in getSnapshot; the browser fires
// `hashchange` on window when the fragment changes. Read-only here: write with
// `window.location.hash = '...'`.
function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener('hashchange', onStoreChange)
  return () => window.removeEventListener('hashchange', onStoreChange)
}

function getSnapshot(): string {
  return window.location.hash
}

function getServerSnapshot(): string {
  return ''
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
