import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-local-storage',
  name: 'useLocalStorage',
  source: 'window.localStorage',
  category: 'storage',
  summary:
    'Estado persistido em localStorage, sincronizado entre abas. Genérico e tipado, com serializer configurável.',
  signature:
    'function useLocalStorage<T>(key: string, initialValue: T, options?: UseLocalStorageOptions<T>): [T, SetValue<T>, () => void]',
  usage: `import { useLocalStorage } from "@/hooks/use-local-storage"

function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage<"light" | "dark">("theme", "dark")

  return (
    <button onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}>
      {theme}
    </button>
  )
}`,
  dependencies: [],
  description: [
    'useLocalStorage é um `useState` que persiste em `localStorage` e se mantém em sincronia entre abas. A API espelha o `useState`: uma tupla `[valor, setValor]`, com um setter que aceita um valor direto ou uma função `(prev) => next`.',
    'É construído sobre `useSyncExternalStore`, `useCallback` e `useMemo`. O detalhe fino: o snapshot é a string crua do storage (primitivo, estável) e a desserialização acontece uma única vez no `useMemo`, devolver o objeto já parseado direto do `getSnapshot` entraria em loop. Cada escrita notifica três audiências: outras abas (evento `storage`), a aba atual (`CustomEvent`) e o React.',
  ],
  parameters: [
    { name: 'key', type: 'string', description: 'A chave usada no `localStorage`.' },
    {
      name: 'initialValue',
      type: 'T',
      description:
        'Valor usado quando a chave não existe (e no servidor). Como no `useState`, só o primeiro valor conta, então um objeto inline não causa nada.',
    },
    {
      name: 'options',
      type: 'UseLocalStorageOptions<T>',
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
      name: 'UseLocalStorageOptions<T>',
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
      title: 'O snapshot é a string crua, não o objeto',
      body: 'Deserializar JSON dentro de getSnapshot criaria um objeto novo a cada chamada, Object.is veria nova referência e entraria em loop infinito. Por isso o snapshot é a string crua (primitivo, estável) e o deserialize acontece uma vez no useMemo do consumidor.',
    },
    {
      title: 'Três audiências por escrita',
      body: 'O evento storage nativo só dispara em OUTRAS abas. Para manter a aba atual em sincronia após a própria escrita, emitimos um CustomEvent. Assim uma escrita notifica: outras abas (evento nativo), esta aba (evento custom) e o React (o store).',
    },
    {
      title: 'subscribe memoizado por key',
      body: 'subscribe filtra os eventos por key, então depende de key e PRECISA ser memoizado por ela. Identidade instável re-assinaria a cada render, o mesmo princípio do useMediaQuery.',
    },
  ],
}
