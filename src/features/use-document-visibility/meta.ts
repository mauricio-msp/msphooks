import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-document-visibility',
  name: 'useDocumentVisibility',
  source: 'document.visibilityState',
  category: 'browser',
  summary:
    'Sabe se a aba está visível ou oculta. Útil para pausar animações, polling ou vídeo quando o usuário sai da página.',
  signature: "function useDocumentVisibility(): 'visible' | 'hidden'",
  usage: `import { useDocumentVisibility } from "@/hooks/use-document-visibility"

function Player() {
  const visibility = useDocumentVisibility()
  const paused = visibility === "hidden"

  return <video data-paused={paused} />
}`,
  dependencies: [],
  description: [
    'useDocumentVisibility informa se a aba está visível ou oculta, reagindo ao evento `visibilitychange`. Serve para pausar trabalho caro quando o usuário sai da página: polling, animações, reprodução de vídeo, reconexões de socket.',
    'É um hook simples: `document.visibilityState` é um getter síncrono e o snapshot é uma string, primitivo, estável por valor. Não precisa de cache nem `useMemo`, só `useSyncExternalStore` com um `subscribe` no escopo do módulo.',
  ],
  returns: {
    type: "'visible' | 'hidden'",
    description: 'O estado de visibilidade atual do documento.',
  },
  notes: [
    {
      title: 'Snapshot primitivo',
      body: 'document.visibilityState é um getter síncrono que muda no evento visibilitychange. O snapshot é uma string, estável por valor, sem necessidade de cache ou useMemo.',
    },
    {
      title: 'subscribe estável',
      body: 'Sem argumentos do componente, subscribe vive no escopo do módulo: assina o visibilitychange uma única vez.',
    },
    {
      title: 'getServerSnapshot otimista',
      body: "Sem document no servidor, 'visible' é o default honesto, a página renderiza assumindo estar visível e corrige no cliente se necessário.",
    },
  ],
}
