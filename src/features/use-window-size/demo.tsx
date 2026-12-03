'use client'

import { useWindowSize } from './index'

export function Demo() {
  const { width, height } = useWindowSize()

  return (
    <div className="space-y-3">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono"
      >
        <span className="text-3xl font-semibold tabular-nums">{width}</span>
        <span className="text-xl text-muted-foreground">×</span>
        <span className="text-3xl font-semibold tabular-nums">{height}</span>
        <span className="text-sm text-muted-foreground">px</span>
      </div>
      <p className="text-sm text-muted-foreground">
        Redimensione a janela do navegador. O objeto retornado só ganha nova referência quando{' '}
        <code>width</code> ou <code>height</code> realmente mudam.
      </p>
    </div>
  )
}
