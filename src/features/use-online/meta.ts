import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-online',
  name: 'useOnline',
  source: 'navigator.onLine',
  category: 'browser',
  summary:
    'Acompanha a conectividade do navegador. O caso mais limpo de fonte externa: um booleano que só muda via eventos.',
  signature: 'function useOnline(): boolean',
  usage: `import { useOnline } from "@/hooks/use-online"

function ConnectionStatus() {
  const online = useOnline()

  return (
    <span role="status">
      {online ? "Você está online" : "Você está offline"}
    </span>
  )
}`,
  dependencies: [],
  description: [
    'useOnline diz, a qualquer momento, se o navegador acredita estar conectado. É o exemplo mais enxuto de uma fonte externa ao React: um único booleano vindo de `navigator.onLine`, sem parâmetros e sem nada a configurar.',
    'Por baixo ele usa `useSyncExternalStore`, a API que o React expõe para ler de algo que vive fora dele. Assinamos os eventos `online` e `offline` e relemos a flag; nada de `useState` + `useEffect`, que abririam brecha para tearing e quebrariam no servidor.',
  ],
  returns: {
    type: 'boolean',
    description:
      '`true` quando o navegador está online, `false` quando offline. Atualiza sozinho quando a conectividade muda.',
  },
  notes: [
    {
      title: 'Leitura direta',
      body: 'navigator.onLine é um getter síncrono, então o getSnapshot lê direto dele. Os eventos online/offline só avisam que algo mudou; quem diz o valor é sempre a flag.',
    },
    {
      title: 'subscribe estável',
      body: 'subscribe não depende de nenhum argumento do componente, então vive no escopo do módulo. Identidade estável significa que o useSyncExternalStore assina uma única vez e nunca re-liga os listeners entre renders.',
    },
    {
      title: 'getServerSnapshot otimista',
      body: 'No servidor não existe navigator. O default é true: assumir que o usuário está online evita um flash de banner "offline" durante a hidratação, e a primeira leitura no cliente corrige se necessário.',
    },
  ],
}
