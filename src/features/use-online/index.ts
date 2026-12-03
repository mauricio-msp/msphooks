import { useSyncExternalStore } from 'react'

// `navigator.onLine` is a synchronous getter, read directly in getSnapshot; the
// browser fires `online`/`offline` when it changes. subscribe lives at module
// scope for a stable identity.
function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener('online', onStoreChange)
  window.addEventListener('offline', onStoreChange)

  return () => {
    window.removeEventListener('online', onStoreChange)
    window.removeEventListener('offline', onStoreChange)
  }
}

function getSnapshot(): boolean {
  return navigator.onLine
}

// No navigator on the server: assume online, corrected on the first client read.
function getServerSnapshot(): boolean {
  return true
}

export function useOnline(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
