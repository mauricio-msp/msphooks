import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-event-listener',
  name: 'useEventListener',
  category: 'events',
  summary:
    'Registra um event listener (window, document ou elemento via ref) com cleanup automático e handler sempre atual.',
  signature:
    'function useEventListener<K extends keyof WindowEventMap>(type: K, handler: (event: WindowEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void',
  usage: `import { useRef } from "react"
import { useEventListener } from "@/hooks/use-event-listener"

function Component() {
  // window (alvo padrão)
  useEventListener("keydown", (e) => console.log(e.key))

  // elemento via ref
  const ref = useRef<HTMLDivElement>(null)
  useEventListener("click", (e) => console.log(e), ref)
}`,
  dependencies: [],
  description: [
    'useEventListener centraliza o padrão addEventListener/removeEventListener: você passa o tipo do evento e um handler, e o cleanup acontece sozinho no unmount. Sobrecargas tipadas cobrem `window` (alvo padrão), `document` e elementos `HTMLElement` via ref, o evento já vem com o tipo certo.',
    'O detalhe que evita bugs comuns: o handler passa por `useEffectEvent`. Uma função inline (que muda de identidade a cada render) **não** re-registra o listener, mas a versão chamada é sempre a mais recente. As opções também não re-registram quando você passa um objeto inline: o efeito depende de `capture`, `passive` e `once`, não da referência do objeto. É a base para hooks de DOM como o useClickOutside.',
  ],
  parameters: [
    { name: 'type', type: 'K', description: 'O nome do evento (ex.: `"click"`, `"keydown"`).' },
    {
      name: 'handler',
      type: '(event) => void',
      description: 'Chamado a cada evento; a versão mais recente é sempre usada.',
    },
    {
      name: 'target',
      type: 'RefObject<Element | Document | null>',
      description: 'Opcional. Ref do alvo; omitido usa `window`.',
    },
    {
      name: 'options',
      type: 'boolean | AddEventListenerOptions',
      description:
        'Opcional. Pode ser inline: só mudanças em `capture`, `passive` ou `once` re-registram.',
    },
  ],
  returns: { type: 'void', description: 'Não retorna nada; mantém o listener enquanto montado.' },
  notes: [
    {
      title: 'Handler via useEffectEvent',
      body: 'useEffectEvent (React 19.2+) substitui o padrão antigo de guardar o handler numa ref atualizada por efeito. O listener é registrado uma vez e sempre chama o handler mais recente, sem depender da identidade dele.',
    },
    {
      title: 'window por padrão, ou um ref',
      body: 'Sem o terceiro argumento, escuta na window. Passando uma ref (document ou elemento), escuta nela. O terceiro argumento é detectado em runtime: se tem `current`, é o alvo; senão, são as options.',
    },
  ],
}
