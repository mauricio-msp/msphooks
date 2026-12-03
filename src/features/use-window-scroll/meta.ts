import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-window-scroll',
  name: 'useWindowScroll',
  source: 'window.scrollX / scrollY',
  category: 'layout',
  summary: 'A posição de scroll da janela ({ x, y }), atualizada no evento de scroll.',
  signature: 'function useWindowScroll(): ScrollPosition',
  usage: `import { useWindowScroll } from "@/hooks/use-window-scroll"

function BackToTop() {
  const { y } = useWindowScroll()
  if (y < 400) return null
  return <button onClick={() => window.scrollTo({ top: 0 })}>Topo</button>
}`,
  dependencies: [],
  description: [
    'useWindowScroll devolve a posição de scroll da janela como `{ x, y }`. `scrollX`/`scrollY` são getters síncronos que mudam no evento `scroll` (registrado como `passive` para não bloquear a rolagem).',
    'Como são dois valores, cada um é um `useSyncExternalStore` separado (primitivos) e o objeto se monta no `useMemo`, o mesmo cuidado do useWindowSize contra o loop de "objeto novo a cada getSnapshot".',
    'O detalhe de performance: `scroll` dispara muito mais rápido que o repaint. A notificação é agrupada por `requestAnimationFrame`, então o React relê o snapshot no máximo uma vez por quadro, sem isso, atualizar o estado a cada pixel rolado vira gargalo.',
  ],
  returns: {
    type: 'ScrollPosition',
    description:
      'Objeto `{ x, y }` com a posição atual. Só muda de referência quando x ou y mudam.',
  },
  typeAliases: [
    {
      name: 'ScrollPosition',
      description: 'A posição de scroll.',
      fields: [
        { name: 'x', type: 'number', description: 'Scroll horizontal em px (`window.scrollX`).' },
        { name: 'y', type: 'number', description: 'Scroll vertical em px (`window.scrollY`).' },
      ],
    },
  ],
  notes: [
    {
      title: 'Coalescido por requestAnimationFrame',
      body: 'O evento scroll dispara dezenas de vezes por quadro. O subscribe agenda um único requestAnimationFrame por rajada e só então chama onStoreChange, o React relê o snapshot uma vez por repaint, não a cada pixel. É o que evita o gargalo de re-render contínuo.',
    },
    {
      title: 'Listener passive',
      body: 'O scroll é registrado com { passive: true }: o handler nunca chama preventDefault, então o navegador rola sem esperar o JS, scroll mais suave.',
    },
    {
      title: 'Um store por eixo',
      body: 'x e y são lidos por stores separados (primitivos) e combinados no useMemo, evitando o loop de objeto novo a cada getSnapshot.',
    },
  ],
}
