import { useSyncExternalStore } from 'react'

// `document.visibilityState` is a synchronous getter that changes
// on `visibilitychange`. The snapshot is a primitive string, stable by value.
function subscribe(onChange: () => void): () => void {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

function getSnapshot(): DocumentVisibilityState {
  return document.visibilityState
}

// No document on the server: 'visible' is the honest optimistic default.
function getServerSnapshot(): DocumentVisibilityState {
  return 'visible'
}

export function useDocumentVisibility(): DocumentVisibilityState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
