import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-throttle-value',
  name: 'useThrottleValue',
  category: 'timing',
  summary: 'Uma cópia de um valor que muda no máximo uma vez por intervalo.',
  signature: 'function useThrottleValue<T>(value: T, intervalMs: number): T',
  usage: `import { useState } from "react"
import { useThrottleValue } from "@/hooks/use-throttle-value"

function Preview() {
  const [text, setText] = useState("")
  const throttled = useThrottleValue(text, 200)
  // renderize a prévia cara com 'throttled'
  return <input value={text} onChange={(e) => setText(e.target.value)} />
}`,
  dependencies: [],
  description: [
    'useThrottleValue devolve uma cópia de `value` que muda no máximo uma vez a cada `intervalMs`. Mudanças rápidas são agrupadas e a mais recente é aplicada quando a janela fecha, útil para acompanhar uma fonte que muda muito (digitação, movimento) sem renderizar a cada alteração.',
    'A diferença para o useDebounceValue: o debounce só atualiza após o silêncio; o throttle atualiza em intervalos regulares mesmo durante uma rajada contínua. Escolha throttle quando precisa de feedback periódico, não apenas no fim.',
  ],
  parameters: [
    { name: 'value', type: 'T', description: 'O valor a throttlar.' },
    {
      name: 'intervalMs',
      type: 'number',
      description: 'Intervalo mínimo entre atualizações, em ms.',
    },
  ],
  returns: {
    type: 'T',
    description: 'A cópia throttled de `value`, que muda no máximo uma vez por intervalo.',
  },
  notes: [
    {
      title: 'Throttle vs debounce',
      body: 'Debounce espera parar de mudar para atualizar uma vez; throttle atualiza com regularidade durante a rajada. Use throttle para barras de progresso, prévias contínuas e leituras de sensores; debounce para busca e auto-save.',
    },
  ],
}
