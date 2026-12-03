import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-web-socket',
  name: 'useWebSocket',
  source: 'WebSocket',
  category: 'browser',
  summary:
    'Conexão WebSocket compartilhada por URL, com readyState reativo e um callback para cada mensagem recebida.',
  signature: 'function useWebSocket(url: string, options?: UseWebSocketOptions): UseWebSocket',
  usage: `import { useState } from "react"
import { useWebSocket } from "@/hooks/use-web-socket"

function Chat() {
  const [messages, setMessages] = useState<string[]>([])
  const { readyState, send } = useWebSocket("wss://example.com/ws", {
    onMessage: (event) => setMessages((list) => [...list, String(event.data)]),
  })

  return (
    <>
      <span>{readyState === 1 ? "conectado" : "desconectado"}</span>
      <button onClick={() => send("ping")}>Enviar</button>
      <ul>{messages.map((m, i) => <li key={i}>{m}</li>)}</ul>
    </>
  )
}`,
  dependencies: [],
  description: [
    'useWebSocket expõe o estado de uma conexão como dado reativo (`readyState`), entrega cada mensagem para `onMessage` e oferece `send` para escrever no socket.',
    'A conexão vive num store **compartilhado por URL**. Dois componentes na mesma URL usam o mesmo socket: uma conexão, sem prop drilling. O socket abre no primeiro assinante e fecha no último.',
    'Estado e eventos ficam separados. `readyState` é estado e entra no snapshot do `useSyncExternalStore`. Mensagens são eventos: várias no mesmo tick viram um único render, então quem precisa de todas usa `onMessage`. `lastMessage` continua disponível para exibir só a mais recente.',
  ],
  parameters: [
    {
      name: 'url',
      type: 'string',
      description: 'A URL do WebSocket (`ws://` ou `wss://`). Identifica o store compartilhado.',
    },
    {
      name: 'options',
      type: 'UseWebSocketOptions',
      optional: true,
      description: 'Callback de mensagens.',
    },
  ],
  returns: {
    type: 'UseWebSocket',
    description: '`{ readyState, lastMessage, send }`, com referência estável enquanto nada muda.',
  },
  typeAliases: [
    {
      name: 'UseWebSocketOptions',
      description: 'Opções do hook.',
      fields: [
        {
          name: 'onMessage',
          type: '(event: MessageEvent) => void',
          optional: true,
          description:
            'Chamado para cada mensagem, sem perder nenhuma. Pode ser inline: sempre roda a versão mais recente.',
        },
      ],
    },
    {
      name: 'UseWebSocket',
      description: 'O retorno do hook.',
      fields: [
        {
          name: 'readyState',
          type: 'ReadyState',
          description: '0 CONNECTING, 1 OPEN, 2 CLOSING, 3 CLOSED.',
        },
        {
          name: 'lastMessage',
          type: 'MessageEvent | null',
          description: 'A mensagem mais recente, para exibição. Não serve como histórico.',
        },
        {
          name: 'send',
          type: '(data: WebSocketData) => boolean',
          description: 'Envia se o socket estiver aberto; retorna `false` caso contrário.',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Mensagens são eventos, não estado',
      body: 'Quando duas mensagens chegam no mesmo tick, o React agrupa as atualizações e renderiza uma vez. Um hook que só expõe lastMessage perde a primeira. onMessage é chamado dentro do listener do socket, uma vez por mensagem.',
    },
    {
      title: 'Eventos atrasados do socket antigo',
      body: 'No StrictMode, o componente monta, desmonta e monta de novo. O primeiro socket é fechado e um novo é aberto, mas o evento close do antigo chega depois e marcaria o novo como fechado. Cada listener confere se ainda pertence ao socket atual antes de mexer no estado.',
    },
    {
      title: 'Snapshot cacheado, send fora dele',
      body: 'getSnapshot devolve o mesmo objeto até algo mudar; reconstruí-lo a cada chamada entraria em loop por Object.is. send é um método estável do store e não participa do snapshot.',
    },
  ],
}
