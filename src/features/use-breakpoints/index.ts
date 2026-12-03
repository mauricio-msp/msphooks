import { useMediaQuery } from '@/features/use-media-query'

// Tailwind's default breakpoints (min-width, in px), plus two smaller mobile
// steps not in Tailwind core: `xxs` (small Android) and `xs` (the 475px value
// from Tailwind's own docs example). Keys MUST stay in ascending order, `active`
// is derived from `Object.keys` order.
export const BREAKPOINTS = {
  xxs: 360,
  xs: 475,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

export type Breakpoint = keyof typeof BREAKPOINTS

export type Breakpoints = Record<Breakpoint, boolean> & {
  /** The largest breakpoint currently matched, or `undefined` below `xxs`. */
  active: Breakpoint | undefined
}

// Composed over useMediaQuery: one `(min-width)` query per breakpoint. The set is
// fixed, so the hook count is stable. Returns a boolean per breakpoint plus the
// largest one currently active, for branching layout/behavior in JS.
export function useBreakpoints(): Breakpoints {
  const xxs = useMediaQuery(`(min-width: ${BREAKPOINTS.xxs}px)`)
  const xs = useMediaQuery(`(min-width: ${BREAKPOINTS.xs}px)`)
  const sm = useMediaQuery(`(min-width: ${BREAKPOINTS.sm}px)`)
  const md = useMediaQuery(`(min-width: ${BREAKPOINTS.md}px)`)
  const lg = useMediaQuery(`(min-width: ${BREAKPOINTS.lg}px)`)
  const xl = useMediaQuery(`(min-width: ${BREAKPOINTS.xl}px)`)
  const xxl = useMediaQuery(`(min-width: ${BREAKPOINTS['2xl']}px)`)

  const matches = { xxs, xs, sm, md, lg, xl, '2xl': xxl } satisfies Record<Breakpoint, boolean>

  // Breakpoints grow monotonically, so the largest active one is the last
  // matching key in ascending order.
  const active = (Object.keys(BREAKPOINTS) as Breakpoint[]).filter((b) => matches[b]).at(-1)

  return { ...matches, active }
}
