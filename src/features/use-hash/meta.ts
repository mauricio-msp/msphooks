import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-hash',
  name: 'useHash',
  source: 'window.location.hash',
  category: 'browser',
  summary: 'O fragmento (#hash) atual da URL, atualizado no evento hashchange.',
  signature: 'function useHash(): string',
  usage: `import { useHash } from "@/hooks/use-hash"

function ActiveSection() {
  const hash = useHash()
  return <span>Seção: {hash || "#topo"}</span>
}`,
  dependencies: [],
  description: [
    'useHash devolve o fragmento da URL (`window.location.hash`, incluindo o `#`). O getSnapshot lê `location.hash` direto, e o navegador dispara `hashchange` em `window` quando o fragmento muda, útil para navegação por âncora ou roteamento leve baseado em hash.',
    'A leitura é somente leitura; para mudar, escreva em `window.location.hash`, o que dispara o evento e atualiza o hook. No servidor, `getServerSnapshot` devolve string vazia.',
  ],
  returns: {
    type: 'string',
    description: 'O hash atual (com `#`), ou string vazia quando não há fragmento.',
  },
  notes: [
    {
      title: 'Leitura, não escrita',
      body: 'O hook só lê o hash. Escrever em window.location.hash dispara o hashchange, que reentra pelo subscribe e atualiza o valor, mantendo uma única fonte da verdade (a URL).',
    },
    {
      title: 'Só hashchange, não pushState',
      body: 'hashchange dispara apenas em mudanças reais do fragmento (#). Navegações via history.pushState/replaceState que alteram o path NÃO disparam o evento, para reagir a essas, use o router. Aqui o escopo é deliberadamente o hash.',
    },
  ],
}
