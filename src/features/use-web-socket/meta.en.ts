import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'WebSocket connection shared by URL, with a reactive readyState and a callback for each message received.',
  usage: `import { useState } from "react"
import { useWebSocket } from "@/hooks/use-web-socket"

function Chat() {
  const [messages, setMessages] = useState<string[]>([])
  const { readyState, send } = useWebSocket("wss://example.com/ws", {
    onMessage: (event) => setMessages((list) => [...list, String(event.data)]),
  })

  return (
    <>
      <span>{readyState === 1 ? "connected" : "disconnected"}</span>
      <button onClick={() => send("ping")}>Send</button>
      <ul>{messages.map((m, i) => <li key={i}>{m}</li>)}</ul>
    </>
  )
}`,
  description: [
    'useWebSocket exposes the state of a connection as reactive data (`readyState`), delivers each message to `onMessage` and offers `send` to write to the socket.',
    'The connection lives in a store **shared by URL**. Two components with the same URL use the same socket: one connection, no prop drilling. The socket opens with the first subscriber and closes with the last.',
    'State and events are separate. `readyState` is state and is part of the `useSyncExternalStore` snapshot. Messages are events: several in the same tick become a single render, so if you need all of them, use `onMessage`. `lastMessage` is still there to show only the latest one.',
  ],
  parameters: {
    url: 'The URL of the WebSocket (`ws://` or `wss://`). Identifies the shared store.',
    options: 'Message callback.',
  },
  returns: '`{ readyState, lastMessage, send }`, with a stable reference while nothing changes.',
  typeAliases: {
    UseWebSocketOptions: {
      description: 'Options of the hook.',
      fields: {
        onMessage:
          'Called for every message, without missing any. Can be inline: the latest version always runs.',
      },
    },
    UseWebSocket: {
      description: 'What the hook returns.',
      fields: {
        readyState: '0 CONNECTING, 1 OPEN, 2 CLOSING, 3 CLOSED.',
        lastMessage: 'The latest message, for display. It is not a history.',
        send: 'Sends if the socket is open; returns `false` otherwise.',
      },
    },
  },
  notes: [
    {
      title: 'Messages are events, not state',
      body: 'When two messages arrive in the same tick, React groups the updates and renders once. A hook that only exposes lastMessage loses the first one. onMessage is called inside the listener of the socket, once per message.',
    },
    {
      title: 'Late events of the old socket',
      body: 'In StrictMode, the component mounts, unmounts and mounts again. The first socket is closed and a new one opens, but the close event of the old one arrives later and would mark the new one as closed. Each listener checks if it still belongs to the current socket before it touches the state.',
    },
    {
      title: 'Cached snapshot, send outside it',
      body: 'getSnapshot returns the same object until something changes; rebuilding it on every call would loop because of Object.is. send is a stable method of the store and is not part of the snapshot.',
    },
  ],
}
