'use client'

import { useWindowScroll } from './index'

export function Demo() {
  const { x, y } = useWindowScroll()

  return (
    <div className="space-y-3">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-baseline gap-x-2 font-mono"
      >
        <span className="text-sm text-muted-foreground">x</span>
        <span className="text-2xl font-semibold tabular-nums">{x}</span>
        <span className="ml-4 text-sm text-muted-foreground">y</span>
        <span className="text-2xl font-semibold tabular-nums">{y}</span>
      </div>
      <p className="text-sm text-muted-foreground">
        Role esta página, <code>y</code> acompanha a posição vertical da janela em tempo real.
      </p>
    </div>
  )
}
