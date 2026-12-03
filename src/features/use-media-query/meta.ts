import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-media-query',
  name: 'useMediaQuery',
  source: 'window.matchMedia',
  category: 'layout',
  summary:
    'Avalia uma media query e re-renderiza quando ela muda. Base para acessibilidade: prefers-reduced-motion, prefers-color-scheme, breakpoints.',
  signature: 'function useMediaQuery(query: string, options?: { defaultValue?: boolean }): boolean',
  usage: `import { useMediaQuery } from "@/hooks/use-media-query"

function Layout() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const isDesktop = useMediaQuery("(min-width: 768px)", { defaultValue: true })

  return isDesktop ? <Sidebar animate={!reduceMotion} /> : <Drawer />
}`,
  dependencies: [],
  description: [
    'useMediaQuery avalia uma media query CSS dentro do React e re-renderiza o componente sempre que o resultado muda. É a base de quase toda decisão responsiva ou de acessibilidade no cliente: breakpoints, `prefers-reduced-motion`, `prefers-color-scheme`, orientação da tela.',
    'É construído sobre `useSyncExternalStore` e `useCallback`. O `matchMedia` entrega um `MediaQueryList` com um getter síncrono (`matches`) e um evento `change`; lemos o getter no snapshot e assinamos o evento. O `useCallback` memoiza o `subscribe` por `query`, sem isso, a assinatura piscaria a cada render e poderia perder mudanças.',
  ],
  parameters: [
    {
      name: 'query',
      type: 'string',
      description: 'A media query a observar, ex.: `(min-width: 768px)`.',
    },
    {
      name: 'options',
      type: 'UseMediaQueryOptions',
      optional: true,
      description: 'Opções de comportamento, principalmente para renderização no servidor.',
    },
  ],
  returns: {
    type: 'boolean',
    description: '`true` se a query casa no momento, `false` caso contrário.',
  },
  typeAliases: [
    {
      name: 'UseMediaQueryOptions',
      description: 'Opções do hook.',
      fields: [
        {
          name: 'defaultValue',
          type: 'boolean',
          optional: true,
          defaultValue: 'false',
          description:
            'Valor retornado no servidor e antes da primeira leitura no cliente, onde `matchMedia` não existe.',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Preferências do sistema',
      body: 'Tema, movimento e contraste do sistema saem direto daqui: useMediaQuery("(prefers-color-scheme: dark)") ou useMediaQuery("(prefers-reduced-motion: reduce)"). Não precisa de um hook para cada um.',
    },
    {
      title: 'Leitura direta',
      body: 'mql.matches é um getter síncrono que podemos ler a qualquer momento, e matchMedia também emite o evento change. Lemos o valor atual em getSnapshot e nos mantemos em sincronia assinando change.',
    },
    {
      title: 'useCallback é correção, não otimização',
      body: 'subscribe captura query no closure, então PRECISA ser memoizado por query. Se sua identidade mudasse a cada render, o useSyncExternalStore destruiria o listener antigo e criaria um novo a cada render, uma assinatura piscando que pode perder mudanças. O useCallback fixa a identidade à única coisa de que ele depende.',
    },
    {
      title: 'getServerSnapshot configurável',
      body: 'No servidor não há matchMedia. Retornamos o defaultValue declarado pelo chamador, um default honesto por query (ex.: false para prefers-*).',
    },
  ],
}
