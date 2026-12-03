import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-session-storage',
  name: 'useSessionStorage',
  source: 'window.sessionStorage',
  category: 'storage',
  summary:
    'Estado persistido em sessionStorage, por aba, some ao fechá-la. Mesma API do useLocalStorage, sem sincronia entre abas.',
  signature:
    'function useSessionStorage<T>(key: string, initialValue: T, options?: UseSessionStorageOptions<T>): [T, SetValue<T>, () => void]',
  usage: `import { useSessionStorage } from "@/hooks/use-session-storage"

function Wizard() {
  const [step, setStep] = useSessionStorage("wizard:step", 1)

  return <button onClick={() => setStep((s) => s + 1)}>Passo {step}</button>
}`,
  dependencies: [],
  description: [
    'useSessionStorage é o gêmeo do `useLocalStorage` para `sessionStorage`: mesmo formato `[valor, setValor]`, mas o estado vive só naquela aba e desaparece quando ela fecha. Bom para estado efêmero de fluxo, passo de um wizard, rascunho de formulário.',
    'A diferença técnica importa: o evento `storage` nativo NUNCA dispara para `sessionStorage`. Então a única notificação é um `CustomEvent` emitido na própria aba a cada escrita. O resto do padrão é idêntico, o snapshot é a string crua e a desserialização ocorre no `useMemo`.',
  ],
  parameters: [
    { name: 'key', type: 'string', description: 'A chave usada no `sessionStorage`.' },
    {
      name: 'initialValue',
      type: 'T',
      description: 'Valor usado quando a chave ainda não existe (e como fallback no servidor).',
    },
    {
      name: 'options',
      type: 'UseSessionStorageOptions<T>',
      optional: true,
      description:
        'Serializadores customizados. Use funções de módulo, não arrow functions inline.',
    },
  ],
  returns: {
    type: '[T, SetValue<T>, () => void]',
    description:
      'Uma tupla: o valor atual, um setter que aceita um valor ou uma função `(prev) => next`, e `remove`, que apaga a chave e volta ao `initialValue`.',
  },
  typeAliases: [
    {
      name: 'UseSessionStorageOptions<T>',
      description: 'Opções de serialização.',
      fields: [
        {
          name: 'serializer',
          type: '(value: T) => string',
          optional: true,
          defaultValue: 'JSON.stringify',
          description: 'Converte o valor para string antes de gravar.',
        },
        {
          name: 'deserializer',
          type: '(raw: string) => T',
          optional: true,
          defaultValue: 'JSON.parse',
          description: 'Converte a string lida de volta para o valor.',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Storage pode lançar exceção',
      body: 'getItem e setItem lançam em modo privado do Safari, com storage desativado por política, em iframes sandbox (SecurityError) e com a cota cheia (QuotaExceededError). O hook trata os dois: leitura falha vira o initialValue e escrita falha mantém o valor atual, sem derrubar a árvore.',
    },
    {
      title: 'storage nativo NÃO dispara para sessionStorage',
      body: 'sessionStorage é escopo de uma aba e o evento storage nativo nunca dispara para ele (nem entre abas, nem na própria). Por isso aqui o único canal de notificação é o CustomEvent same-tab, diferença concreta em relação ao useLocalStorage.',
    },
    {
      title: 'Mesmo padrão de snapshot',
      body: 'Como no useLocalStorage, o snapshot é a string crua (primitivo, estável) e o deserialize ocorre uma vez no useMemo, nunca um objeto novo em getSnapshot.',
    },
  ],
}
