import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-resize-observer',
  name: 'useResizeObserver',
  category: 'layout',
  summary: 'O tamanho (content-box) de um elemento via ResizeObserver, atualizado quando ele muda.',
  signature: 'function useResizeObserver(): UseResizeObserverReturn',
  usage: `import { useResizeObserver } from "@/hooks/use-resize-observer"

function Box() {
  const { ref, size } = useResizeObserver()
  return <div ref={ref}>{size ? \`\${size.width}×\${size.height}\` : "…"}</div>
}`,
  dependencies: [],
  description: [
    'useResizeObserver observa o tamanho do content-box de um elemento e devolve `{ width, height }`, atualizando só quando o tamanho muda de fato. É a forma certa de criar componentes que reagem ao próprio tamanho (container queries em JS, gráficos responsivos, layouts adaptativos) sem ouvir `resize` da janela inteira.',
    'Devolve um callback ref para você anexar ao elemento. Diferente de um `RefObject`, ele também funciona quando o elemento aparece depois (renderização condicional) ou é trocado por outro. Retorna `undefined` até a primeira medição e desconecta o observer no unmount.',
  ],
  returns: {
    type: 'UseResizeObserverReturn',
    description: '`{ ref, size }`: o callback ref e o tamanho medido.',
  },
  typeAliases: [
    {
      name: 'UseResizeObserverReturn',
      description: 'O retorno do hook.',
      fields: [
        {
          name: 'ref',
          type: '(node: Element | null) => void',
          description: 'Callback ref para anexar ao elemento: `<div ref={ref} />`.',
        },
        {
          name: 'size',
          type: 'Size | undefined',
          description: 'Tamanho do content-box, ou `undefined` antes da primeira medição.',
        },
      ],
    },
    {
      name: 'Size',
      description: 'Dimensões do content-box.',
      fields: [
        { name: 'width', type: 'number', description: 'Largura em px.' },
        { name: 'height', type: 'number', description: 'Altura em px.' },
      ],
    },
  ],
  notes: [
    {
      title: 'Callback ref em vez de RefObject',
      body: 'Com um RefObject, o efeito roda uma vez e nunca percebe se o elemento só aparece depois. O callback ref guarda o nó em estado: quando o elemento muda, o observer é recriado. É o mesmo formato do useIntersectionObserver.',
    },
    {
      title: 'Escopado ao elemento, não global',
      body: 'Um ResizeObserver por ref, criado no efeito e desconectado no unmount. Diferente dos hooks de fonte global (useWindowSize), aqui o estado é por componente, useState é o encaixe, não useSyncExternalStore.',
    },
    {
      title: 'Atualiza só na mudança',
      body: 'O observer só dispara quando o tamanho muda, então o setState (e o re-render) acontece exatamente quando necessário, nada de polling.',
    },
  ],
}
