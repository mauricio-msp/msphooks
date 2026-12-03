import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-debounce-value',
  name: 'useDebounceValue',
  category: 'timing',
  summary: 'Uma versão "atrasada" de um valor, que só atualiza após um período sem mudanças.',
  signature: 'function useDebounceValue<T>(value: T, delayMs: number): T',
  usage: `import { useState } from "react"
import { useDebounceValue } from "@/hooks/use-debounce-value"

function Search() {
  const [query, setQuery] = useState("")
  const debounced = useDebounceValue(query, 300)
  // dispare a busca com 'debounced', não com 'query'
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />
}`,
  dependencies: [],
  description: [
    'useDebounceValue devolve uma cópia de `value` que só se atualiza depois de `delayMs` sem novas mudanças. Cada mudança reinicia o timer; o cleanup do efeito cancela o agendamento pendente, então valores intermediários (digitação rápida) nunca são emitidos.',
    'É o caso clássico de busca/auto-save: você liga o input ao estado imediato e dispara o trabalho caro com o valor debounced.',
  ],
  parameters: [
    { name: 'value', type: 'T', description: 'O valor a debouncar.' },
    { name: 'delayMs', type: 'number', description: 'Tempo de espera, em milissegundos.' },
  ],
  returns: {
    type: 'T',
    description: 'A cópia atrasada de `value`, atualizada após `delayMs` de estabilidade.',
  },
  notes: [
    {
      title: 'O cleanup é o debounce',
      body: 'A cada mudança de value o efeito reexecuta: o cleanup cancela o setTimeout anterior antes de agendar o próximo. Sem esse clearTimeout, todos os valores intermediários seriam emitidos após o delay.',
    },
  ],
}
