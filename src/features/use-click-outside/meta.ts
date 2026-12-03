import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-click-outside',
  name: 'useClickOutside',
  category: 'events',
  summary: 'Dispara um callback quando o usuário clica fora de um elemento referenciado.',
  signature:
    'function useClickOutside<T extends HTMLElement>(ref: RefObject<T | null>, handler: (event: PointerEvent) => void): void',
  usage: `import { useRef, useState } from "react"
import { useClickOutside } from "@/hooks/use-click-outside"

function Dropdown() {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(true)
  useClickOutside(ref, () => setOpen(false))
  return open ? <div ref={ref}>Menu</div> : null
}`,
  dependencies: ['use-event-listener'],
  description: [
    'useClickOutside chama o `handler` quando um clique ou toque acontece fora do elemento apontado por `ref`. Ele escuta `pointerdown`, que cobre mouse, toque e caneta num evento só, e dispara antes da mudança de foco e de handlers de click que param a propagação.',
    'Padrão de fechar popovers, dropdowns e menus. O handler pode ser inline: o useEventListener por baixo nunca re-registra o listener por causa disso.',
  ],
  parameters: [
    {
      name: 'ref',
      type: 'RefObject<T | null>',
      description: 'Ref do elemento considerado "dentro".',
    },
    {
      name: 'handler',
      type: '(event: PointerEvent) => void',
      description: 'Chamado quando o press ocorre fora do elemento.',
    },
  ],
  returns: {
    type: 'void',
    description: 'Não retorna nada; registra os listeners enquanto montado.',
  },
  notes: [
    {
      title: 'pointerdown, não mousedown + touchstart',
      body: 'Em tela de toque, o navegador dispara touchstart e depois um mousedown emulado. Escutando os dois, o handler rodava duas vezes. pointerdown unifica mouse, toque e caneta num evento só.',
    },
    {
      title: 'Cuidado com portals',
      body: 'A checagem usa event.composedPath(), que também funciona dentro de shadow DOM. Conteúdo renderizado em portal (ex.: um menu fora do DOM do ref) conta como "fora" e fecharia sozinho. Quando o overlay usa portal, referencie o nó do portal ou cheque múltiplos refs antes de chamar o handler.',
    },
  ],
}
