import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-throttle-callback',
  name: 'useThrottleCallback',
  category: 'timing',
  summary: 'Versão throttled de uma função: executa no máximo uma vez por intervalo.',
  signature:
    'function useThrottleCallback<A extends unknown[]>(callback: (...args: A) => void, intervalMs: number): ThrottledFn<A>',
  usage: `import { useThrottleCallback } from "@/hooks/use-throttle-callback"

function Tracker({ report }: { report: (x: number) => void }) {
  const throttled = useThrottleCallback(report, 200)
  return <div onPointerMove={(e) => throttled(e.clientX)} />
}`,
  dependencies: [],
  description: [
    'useThrottleCallback devolve uma versão estável de `callback` limitada a uma execução por `intervalMs`. A primeira chamada roda imediatamente (leading edge); chamadas seguintes dentro da janela são limitadas, e a mais recente roda no fim da janela (trailing edge). `cancel` aborta um disparo pendente.',
    'Diferente do debounce, que espera o silêncio, o throttle garante execução periódica durante uma rajada contínua. Ideal para eventos de alta frequência (pointermove, scroll handlers) onde você quer reagir com regularidade, não só no fim.',
  ],
  parameters: [
    {
      name: 'callback',
      type: '(...args: A) => void',
      description: 'A função a ser throttled. A mais recente é sempre usada.',
    },
    { name: 'intervalMs', type: 'number', description: 'Intervalo mínimo entre execuções, em ms.' },
  ],
  returns: {
    type: 'ThrottledFn<A>',
    description: 'A função throttled, com um método `cancel()` para abortar um disparo pendente.',
  },
  typeAliases: [
    {
      name: 'ThrottledFn<A>',
      description: 'A função throttled.',
      fields: [
        {
          name: '(...args)',
          type: '(...args: A) => void',
          description: 'Executa respeitando o intervalo.',
        },
        { name: 'cancel', type: '() => void', description: 'Cancela o disparo trailing pendente.' },
      ],
    },
  ],
  notes: [
    {
      title: 'Leading + trailing',
      body: 'A primeira chamada dispara na hora; a última de uma rajada dispara ao fechar a janela. Assim nem a primeira ação é perdida (leading) nem a última fica de fora (trailing).',
    },
    {
      title: 'Callback via ref',
      body: 'Como no debounce, o callback vive num ref atualizado por efeito e o wrapper é memoizado por intervalMs, identidade estável mesmo com callback inline.',
    },
  ],
}
