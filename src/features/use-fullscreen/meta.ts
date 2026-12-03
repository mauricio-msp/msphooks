import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-fullscreen',
  name: 'useFullscreen',
  source: 'document.fullscreenElement',
  category: 'browser',
  summary:
    'Estado de tela cheia de um elemento via Fullscreen API, com isFullscreen reativo e comandos enter/exit/toggle estáveis fora do snapshot.',
  signature: 'function useFullscreen<T extends Element>(ref: RefObject<T | null>): UseFullscreen',
  usage: `import { useRef } from "react"
import { useFullscreen } from "@/hooks/use-fullscreen"

function Player() {
  const ref = useRef<HTMLDivElement>(null)
  const { isFullscreen, toggle } = useFullscreen(ref)

  return (
    <div ref={ref}>
      <button onClick={() => toggle()}>{isFullscreen ? "Sair" : "Tela cheia"}</button>
    </div>
  )
}`,
  dependencies: [],
  description: [
    'useFullscreen controla o estado de tela cheia de um elemento referenciado. `isFullscreen` diz se aquele elemento é o `document.fullscreenElement` atual, e `enter`/`exit`/`toggle` são os comandos.',
    '`document.fullscreenElement` é um getter síncrono que muda no evento `fullscreenchange`. Como o valor de interesse é um **booleano primitivo**, não há armadilha de snapshot-objeto, uma chamada de `useSyncExternalStore` lendo o booleano basta, sem store manual.',
    'A distinção que o hook deixa explícita: `isFullscreen` é **estado** (entra no snapshot), mas `enter`/`exit`/`toggle` são **comandos**, métodos estáveis (`useCallback`) que ficam fora do snapshot. Misturar comando com estado é um erro comum; aqui eles são deliberadamente separados.',
  ],
  parameters: [
    {
      name: 'ref',
      type: 'RefObject<T | null>',
      description: 'Ref para o elemento que deve entrar em tela cheia.',
    },
  ],
  returns: {
    type: 'UseFullscreen',
    description: '`{ supported, isFullscreen, enter, exit, toggle }`.',
  },
  typeAliases: [
    {
      name: 'UseFullscreen',
      description: 'O retorno do hook.',
      fields: [
        {
          name: 'supported',
          type: 'boolean',
          description: 'Se a Fullscreen API existe. `false` no servidor e na hidratação.',
        },
        {
          name: 'isFullscreen',
          type: 'boolean',
          description: 'True quando o elemento referenciado é o fullscreenElement atual.',
        },
        {
          name: 'enter',
          type: '() => Promise<void>',
          description: 'Pede tela cheia para o elemento.',
        },
        { name: 'exit', type: '() => Promise<void>', description: 'Sai da tela cheia, se ativa.' },
        {
          name: 'toggle',
          type: '() => Promise<void>',
          description: 'Entra se fora, sai se dentro.',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'O bug do null === null',
      body: 'Antes do ref ser anexado, ref.current é null, e fora de tela cheia document.fullscreenElement também é null. A comparação direta dava true no primeiro render. O getSnapshot agora exige ref.current !== null.',
    },
    {
      title: 'Suporte lido pelo store',
      body: 'Calcular supported no carregamento do módulo dá false no servidor e true no cliente, e a hidratação diverge. Ler pelo useSyncExternalStore com getServerSnapshot false resolve: o servidor e a hidratação concordam, e o valor real chega logo depois.',
    },
    {
      title: 'Um booleano primitivo',
      body: 'isFullscreen é lido de document.fullscreenElement === ref.current em getSnapshot; o evento fullscreenchange mantém o React em sincronia. Booleano é estável, sem store manual, sem loop por Object.is.',
    },
    {
      title: 'Estado vs comando',
      body: 'isFullscreen é estado e entra no snapshot. enter/exit/toggle são comandos: métodos estáveis (useCallback) fora do snapshot. Separar os dois é a parte didática, comando não é estado reativo.',
    },
    {
      title: 'Promises da API',
      body: 'requestFullscreen/exitFullscreen são assíncronos e podem rejeitar (gesto do usuário ausente, política de permissões). enter/exit retornam a promise para o consumidor tratar; a atualização de isFullscreen vem do evento, não da promise.',
    },
  ],
}
