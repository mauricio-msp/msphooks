import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-breakpoints',
  name: 'useBreakpoints',
  category: 'layout',
  summary:
    'Booleano por breakpoint (Tailwind + xxs/xs) + o maior ativo. Lógica responsiva em JS, sem reescrever media queries.',
  signature: 'function useBreakpoints(): Breakpoints',
  usage: `import { useBreakpoints } from "@/hooks/use-breakpoints"

function Nav() {
  const { md, active } = useBreakpoints()
  // mostra menu completo a partir de md; senão, um botão
  return md ? <FullMenu /> : <MenuButton />
  // ou: active === "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | undefined
}`,
  dependencies: ['use-media-query'],
  description: [
    'useBreakpoints devolve um booleano para cada breakpoint (`xxs`…`2xl`) mais `active`, o maior atualmente em vigor. Além dos breakpoints do Tailwind (`sm`…`2xl`), inclui dois passos menores para mobile: `xxs` (360px) e `xs` (475px, o valor do exemplo da própria doc do Tailwind). É para quando a lógica responsiva precisa viver no JS, renderizar componentes diferentes, alternar comportamento, e não só em classes CSS.',
    'É composto sobre `useMediaQuery`: uma query `(min-width)` por breakpoint. Como o conjunto é fixo, a contagem de hooks é estável (sem violar as regras dos hooks). Herda a segurança em SSR do useMediaQuery.',
  ],
  returns: {
    type: 'Breakpoints',
    description:
      '`{ xxs, xs, sm, md, lg, xl, "2xl", active }`, um booleano por breakpoint e o maior ativo.',
  },
  typeAliases: [
    {
      name: 'Breakpoints',
      description: 'Os breakpoints ativos.',
      fields: [
        { name: 'xxs', type: 'boolean', description: '≥ 360px.' },
        { name: 'xs', type: 'boolean', description: '≥ 475px.' },
        { name: 'sm', type: 'boolean', description: '≥ 640px.' },
        { name: 'md', type: 'boolean', description: '≥ 768px.' },
        { name: 'lg', type: 'boolean', description: '≥ 1024px.' },
        { name: 'xl', type: 'boolean', description: '≥ 1280px.' },
        { name: '2xl', type: 'boolean', description: '≥ 1536px.' },
        {
          name: 'active',
          type: "'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | undefined",
          description: 'O maior breakpoint ativo (undefined abaixo de xxs).',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Composição sobre useMediaQuery',
      body: 'Nenhum store novo: uma chamada de useMediaQuery por breakpoint. O conjunto é fixo (Tailwind), então a contagem de hooks nunca muda, seguro pelas regras dos hooks.',
    },
    {
      title: 'CSS quando der, JS quando precisar',
      body: 'Para mostrar/esconder, prefira classes Tailwind (zero JS). Use este hook quando a decisão é estrutural, renderizar árvores diferentes, lógica condicional, onde uma media query no CSS não basta.',
    },
  ],
}
