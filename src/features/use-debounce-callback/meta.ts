import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-debounce-callback',
  name: 'useDebounceCallback',
  category: 'timing',
  summary: 'Versão debounced de uma função: só executa após um período sem novas chamadas.',
  signature:
    'function useDebounceCallback<A extends unknown[]>(callback: (...args: A) => void, delayMs: number): DebouncedFn<A>',
  usage: `import { useDebounceCallback } from "@/hooks/use-debounce-callback"

function Search({ onSearch }: { onSearch: (q: string) => void }) {
  const debounced = useDebounceCallback(onSearch, 300)
  return <input onChange={(e) => debounced(e.target.value)} />
}`,
  dependencies: [],
  description: [
    'useDebounceCallback devolve uma versão estável de `callback` que só dispara após `delayMs` sem novas chamadas. Cada chamada reinicia o timer; o método `cancel` descarta um disparo pendente. É o irmão "de função" do useDebounceValue, útil quando você quer debouncar uma ação (salvar, buscar) e não um valor.',
    'A identidade da função retornada só muda quando `delayMs` muda. Um `ref` mantém sempre o `callback` mais recente, então passar uma função inline diferente a cada render não recria o wrapper nem perde o timer pendente.',
  ],
  parameters: [
    {
      name: 'callback',
      type: '(...args: A) => void',
      description: 'A função a ser debounced. A mais recente é sempre usada.',
    },
    { name: 'delayMs', type: 'number', description: 'Tempo de espera sem chamadas, em ms.' },
  ],
  returns: {
    type: 'DebouncedFn<A>',
    description: 'A função debounced, com um método `cancel()` para abortar um disparo pendente.',
  },
  typeAliases: [
    {
      name: 'DebouncedFn<A>',
      description: 'A função debounced.',
      fields: [
        { name: '(...args)', type: '(...args: A) => void', description: 'Agenda o disparo.' },
        { name: 'cancel', type: '() => void', description: 'Cancela um disparo pendente.' },
      ],
    },
  ],
  notes: [
    {
      title: 'Callback via ref, identidade estável',
      body: 'O callback vive em um ref atualizado por efeito, e o wrapper é memoizado por delayMs. Assim a função retornada não muda de identidade a cada render (não recria o timer) mesmo recebendo um callback inline diferente toda vez.',
    },
    {
      title: 'Limpeza no unmount',
      body: 'Um efeito de cleanup chama clearTimeout ao desmontar, evitando que um disparo pendente toque um componente já removido.',
    },
  ],
}
