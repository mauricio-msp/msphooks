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
        <span className="text-muted-foreground text-sm">x</span>
        <span className="font-semibold text-2xl tabular-nums">{x}</span>
        <span className="ml-4 text-muted-foreground text-sm">y</span>
        <span className="font-semibold text-2xl tabular-nums">{y}</span>
      </div>
      <p className="text-muted-foreground text-sm">
        Role esta página, <code>y</code> acompanha a posição vertical da janela em tempo real.
      </p>
    </div>
  )
}
