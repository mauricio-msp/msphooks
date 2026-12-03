import { useEffect, useEffectEvent, useMemo, useSyncExternalStore } from 'react'

/** Mirrors the numeric WebSocket.readyState constants. */
export type ReadyState = 0 | 1 | 2 | 3 // CONNECTING | OPEN | CLOSING | CLOSED

/** Anything WebSocket.send accepts, kept in sync with the DOM lib. */
export type WebSocketData = Parameters<WebSocket['send']>[0]

export interface UseWebSocketOptions {
  /**
   * Called for EVERY message. Prefer this over `lastMessage` when you can't
   * afford to drop messages (chat, logs): several messages arriving in the same
   * tick collapse into a single render, and `lastMessage` only shows the last.
   */
  onMessage?: (event: MessageEvent) => void
}

export interface UseWebSocket {
  readyState: ReadyState
  /** The latest message, for display. Not a log: see `onMessage`. */
  lastMessage: MessageEvent | null
  send: (data: WebSocketData) => boolean
}

interface Snapshot {
  readyState: ReadyState
  lastMessage: MessageEvent | null
}

interface SocketStore {
  subscribe: (onStoreChange: () => void) => () => void
  getSnapshot: () => Snapshot
  send: (data: WebSocketData) => boolean
  addMessageListener: (listener: (event: MessageEvent) => void) => () => void
}

// One reference-counted store per URL, shared by every component on that URL:
// a single connection, no duplicate sockets. The snapshot is CACHED, so
// getSnapshot returns a stable reference until something changes.
function createSocketStore(url: string): SocketStore {
  let ws: WebSocket | null = null
  let snapshot: Snapshot = { readyState: 3, lastMessage: null }
  const listeners = new Set<() => void>()
  const messageListeners = new Set<(event: MessageEvent) => void>()

  const set = (patch: Partial<Snapshot>) => {
    snapshot = { ...snapshot, ...patch }
    for (const listener of listeners) listener()
  }

  const connect = () => {
    const socket = new WebSocket(url)
    ws = socket
    set({ readyState: socket.readyState as ReadyState })

    // Every handler checks it still belongs to the CURRENT socket. After a
    // quick close/reopen (StrictMode remount), the old socket's late `close`
    // event would otherwise overwrite the new socket's state.
    const isCurrent = () => ws === socket

    socket.addEventListener('open', () => {
      if (isCurrent()) set({ readyState: 1 })
    })
    socket.addEventListener('close', () => {
      if (isCurrent()) set({ readyState: 3 })
    })
    socket.addEventListener('error', () => {
      if (isCurrent()) set({ readyState: socket.readyState as ReadyState })
    })
    socket.addEventListener('message', (event) => {
      if (!isCurrent()) return
      for (const listener of messageListeners) listener(event)
      set({ lastMessage: event })
    })
  }

  return {
    subscribe(onStoreChange) {
      // Open lazily on the first subscriber; close on the last.
      if (listeners.size === 0) connect()

      listeners.add(onStoreChange)

      return () => {
        listeners.delete(onStoreChange)

        if (listeners.size === 0) {
          // Keep the store itself cached: deleting it would rebuild a new store
          // (and a new subscribe identity) on the next render, looping forever.
          const socket = ws
          ws = null
          socket?.close()
          snapshot = { readyState: 3, lastMessage: null }
        }
      }
    },
    getSnapshot: () => snapshot,
    send(data) {
      if (ws?.readyState !== 1) return false
      ws.send(data)
      return true
    },
    addMessageListener(listener) {
      messageListeners.add(listener)
      return () => messageListeners.delete(listener)
    },
  }
}

const stores = new Map<string, SocketStore>()

function getStore(url: string): SocketStore {
  let store = stores.get(url)

  if (!store) {
    store = createSocketStore(url)
    stores.set(url, store)
  }

  return store
}

// No socket on the server: it reads as CLOSED.
const SERVER_SNAPSHOT: Snapshot = { readyState: 3, lastMessage: null }
const getServerSnapshot = () => SERVER_SNAPSHOT

export function useWebSocket(url: string, options: UseWebSocketOptions = {}): UseWebSocket {
  // Same store instance per URL, so subscribe/getSnapshot keep their identity.
  const store = getStore(url)
  const { readyState, lastMessage } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerSnapshot,
  )

  // Messages are events, not state: deliver each one to the callback.
  const onMessage = useEffectEvent((event: MessageEvent) => options.onMessage?.(event))
  useEffect(() => store.addMessageListener((event) => onMessage(event)), [store])

  return useMemo(
    () => ({ readyState, lastMessage, send: store.send }),
    [readyState, lastMessage, store],
  )
}
