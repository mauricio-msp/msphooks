import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-previous',
  name: 'usePrevious',
  category: 'state',
  summary: 'O valor anterior de uma prop ou estado, útil para comparar com o atual.',
  signature: 'function usePrevious<T>(value: T): T | undefined',
  usage: `import { usePrevious } from "@/hooks/use-previous"

function Counter({ count }: { count: number }) {
  const previous = usePrevious(count)
  return <span>{previous} → {count}</span>
}`,
  dependencies: [],
  description: [
    'usePrevious devolve o valor que `value` tinha antes da última mudança. No primeiro render não há anterior, e o retorno é `undefined`.',
    'Ele compara durante o render e guarda o par em estado, o padrão que a documentação do React recomenda. Nenhuma ref é lida durante o render, então o hook continua correto com renderização concorrente e com o React Compiler.',
  ],
  parameters: [{ name: 'value', type: 'T', description: 'O valor a ser lembrado entre renders.' }],
  returns: {
    type: 'T | undefined',
    description: 'O valor anterior distinto, ou `undefined` antes da primeira mudança.',
  },
  notes: [
    {
      title: 'Por que não uma ref',
      body: 'A versão clássica guarda o valor numa ref e a lê durante o render. O React proíbe ler ref.current no render, e o resultado também é estranho: qualquer re-render sem relação faz o "anterior" virar igual ao atual. Comparando durante o render, o anterior só muda quando o valor muda.',
    },
    {
      title: 'Um render extra, e só quando muda',
      body: 'Quando value muda, o hook chama setState durante o render. O React descarta esse render e refaz na hora, antes de pintar. Re-renders em que value não mudou não custam nada.',
    },
  ],
}
