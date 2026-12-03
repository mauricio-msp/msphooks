import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-interval',
  name: 'useInterval',
  category: 'timing',
  summary: 'setInterval declarativo: roda um callback a cada N ms, com pausa via delay null.',
  signature: 'function useInterval(callback: () => void, delayMs: number | null): void',
  usage: `import { useState } from "react"
import { useInterval } from "@/hooks/use-interval"

function Clock() {
  const [now, setNow] = useState(() => Date.now())
  // null pausa; um número (re)agenda
  useInterval(() => setNow(Date.now()), 1000)
  return <time>{new Date(now).toLocaleTimeString()}</time>
}`,
  dependencies: [],
  description: [
    'useInterval roda `callback` a cada `delayMs` milissegundos. Passar `delayMs === null` pausa, nenhum intervalo é agendado, sem precisar desmontar o componente nem mexer no callback.',
    'O callback passa por `useEffectEvent` (React 19.2+): ele sempre enxerga as props e o estado mais recentes, e uma arrow function inline não reagenda o timer. Só uma mudança em `delayMs` recria o intervalo, o que evita o bug clássico do `setInterval` lendo estado obsoleto.',
  ],
  parameters: [
    { name: 'callback', type: '() => void', description: 'Função executada a cada tick.' },
    {
      name: 'delayMs',
      type: 'number | null',
      description: 'Intervalo em milissegundos, ou `null` para pausar.',
    },
  ],
  returns: {
    type: 'void',
    description: 'Não retorna nada; o agendamento é gerido pelo efeito.',
  },
  notes: [
    {
      title: 'useEffectEvent no lugar da ref',
      body: 'Antes, o padrão era guardar o callback numa ref atualizada por efeito. useEffectEvent faz o mesmo de forma oficial: a função chamada dentro do intervalo lê sempre os valores atuais e não entra nas dependências. O efeito depende só de delayMs.',
    },
    {
      title: 'Pausar sem desmontar',
      body: 'Para pausar, passe null em vez de condicionar a montagem do componente. O cleanup do efeito faz clearInterval, e o próximo número reativa o tick.',
    },
  ],
}
