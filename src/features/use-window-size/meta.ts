import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-window-size',
  name: 'useWindowSize',
  source: 'window.innerWidth / innerHeight',
  category: 'layout',
  summary:
    'Largura e altura da viewport, atualizadas no resize. Demonstra a armadilha do snapshot-objeto e a solução de duas chamadas.',
  signature: 'function useWindowSize(): { width: number; height: number }',
  usage: `import { useWindowSize } from "@/hooks/use-window-size"

function Viewport() {
  const { width, height } = useWindowSize()

  return (
    <p>
      {width} × {height}
    </p>
  )
}`,
  dependencies: [],
  description: [
    'useWindowSize devolve as dimensões da viewport e as mantém atualizadas conforme a janela é redimensionada. Útil para layouts que dependem de medidas reais, não só de breakpoints, virtualização de listas, canvas, cálculos de posição.',
    'É o exemplo didático da armadilha do snapshot. A fonte (`innerWidth`/`innerHeight`) tem getters síncronos, mas devolver `{ width, height }` direto do `getSnapshot` criaria um objeto novo a cada leitura e entraria em loop infinito. A correção: ler cada dimensão como um primitivo via `useSyncExternalStore` e montar o objeto no consumidor com `useMemo`.',
  ],
  returns: {
    type: '{ width: number; height: number }',
    description:
      'A largura e a altura atuais da viewport, em pixels. A referência do objeto só muda quando `width` ou `height` mudam.',
  },
  typeAliases: [
    {
      name: 'WindowSize',
      description: 'Formato do retorno.',
      fields: [
        {
          name: 'width',
          type: 'number',
          description: 'Largura da viewport (`window.innerWidth`).',
        },
        {
          name: 'height',
          type: 'number',
          description: 'Altura da viewport (`window.innerHeight`).',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'A armadilha do snapshot-objeto',
      body: 'Um getSnapshot único que retorna { width, height } cria um objeto novo a cada chamada. O useSyncExternalStore compara snapshots com Object.is, vê uma referência diferente toda vez e re-renderiza para sempre, loop infinito.',
    },
    {
      title: 'A solução: uma chamada por primitivo',
      body: 'Uma chamada de useSyncExternalStore por valor primitivo. Números comparam por valor, então cada store é estável. Montamos o objeto no consumidor com useMemo, produzindo um resultado referencialmente estável que só muda quando width ou height de fato mudam.',
    },
    {
      title: 'getServerSnapshot honesto',
      body: 'Sem window no servidor, 0 é o sentinela honesto de "desconhecido". O consumidor pode ramificar nele, por exemplo, não renderizar nada até chegar uma medição real.',
    },
  ],
}
