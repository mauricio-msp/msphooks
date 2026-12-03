import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-toggle',
  name: 'useToggle',
  category: 'state',
  summary: 'Estado booleano com um alternador que também aceita um valor explícito.',
  signature: 'function useToggle(initialValue?: boolean): [boolean, Toggle]',
  usage: `import { useToggle } from "@/hooks/use-toggle"

function Panel() {
  const [open, toggle] = useToggle()
  return (
    <>
      <button onClick={() => toggle()}>Alternar</button>
      <button onClick={() => toggle(false)}>Fechar</button>
      {open && <div>Conteúdo</div>}
    </>
  )
}`,
  dependencies: [],
  description: [
    'useToggle é um `useState` booleano enxuto: devolve o valor e uma função que inverte o estado quando chamada sem argumento, ou define explicitamente quando recebe um booleano. O setter é estável (`useCallback`), seguro para passar como prop.',
  ],
  parameters: [
    {
      name: 'initialValue',
      type: 'boolean',
      optional: true,
      defaultValue: 'false',
      description: 'Valor inicial do booleano.',
    },
  ],
  returns: {
    type: '[boolean, Toggle]',
    description: 'Tupla com o valor atual e o alternador `(next?: boolean) => void`.',
  },
  typeAliases: [
    {
      name: 'Toggle',
      description: 'O alternador.',
      fields: [
        {
          name: '(next?)',
          type: '(next?: boolean) => void',
          description: 'Sem argumento inverte; com booleano define o valor.',
        },
      ],
    },
  ],
  notes: [],
}
