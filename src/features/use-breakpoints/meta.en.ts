import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'A boolean for each breakpoint (Tailwind plus xxs/xs) and the largest active one. Responsive logic in JS, without rewriting media queries.',
  usage: `import { useBreakpoints } from "@/hooks/use-breakpoints"

function Nav() {
  const { md, active } = useBreakpoints()
  // full menu from md up; a button below it
  return md ? <FullMenu /> : <MenuButton />
  // or: active === "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | undefined
}`,
  description: [
    'useBreakpoints returns a boolean for each breakpoint (`xxs`…`2xl`) plus `active`, the largest one in effect. Besides the Tailwind breakpoints (`sm`…`2xl`), it has two smaller steps for mobile: `xxs` (360px) and `xs` (475px, the value used in the example of the Tailwind docs). Use it when the responsive logic has to live in JS, to render different components or switch behavior, and not only in CSS classes.',
    'It is composed over `useMediaQuery`: one `(min-width)` query per breakpoint. The set is fixed, so the number of hooks is stable (no rule of hooks is broken). It inherits the SSR safety of useMediaQuery.',
  ],
  returns:
    '`{ xxs, xs, sm, md, lg, xl, "2xl", active }`, a boolean per breakpoint and the largest active one.',
  typeAliases: {
    Breakpoints: {
      description: 'The active breakpoints.',
      fields: {
        xxs: '≥ 360px.',
        xs: '≥ 475px.',
        sm: '≥ 640px.',
        md: '≥ 768px.',
        lg: '≥ 1024px.',
        xl: '≥ 1280px.',
        '2xl': '≥ 1536px.',
        active: 'The largest active breakpoint (undefined below xxs).',
      },
    },
  },
  notes: [
    {
      title: 'Composed over useMediaQuery',
      body: 'No new store: one useMediaQuery call per breakpoint. The set is fixed (Tailwind), so the number of hooks never changes, which is safe under the rules of hooks.',
    },
    {
      title: 'CSS when you can, JS when you must',
      body: 'To show or hide something, prefer Tailwind classes (zero JS). Use this hook when the decision is structural, such as rendering different trees or conditional logic, where a media query in CSS is not enough.',
    },
  ],
}
