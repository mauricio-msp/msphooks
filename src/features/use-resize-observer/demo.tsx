'use client'

import { useResizeObserver } from './index'

export function Demo() {
  const { ref, size } = useResizeObserver()

  return (
    <div className="space-y-3">
      <textarea
        ref={ref}
        defaultValue="Arraste o canto inferior direito para redimensionar."
        className="box-border block h-24 max-h-64 w-full max-w-full resize rounded-lg border bg-muted/40 p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <p className="font-mono text-sm">
        <span className="text-muted-foreground">tamanho = </span>
        <span className="font-semibold tabular-nums">
          {size ? `${Math.round(size.width)} × ${Math.round(size.height)} px` : 'medindo'}
        </span>
      </p>
      <p className="text-sm text-muted-foreground">
        Redimensione o campo acima pelo canto inferior direito. O tamanho reage via{' '}
        <code>ResizeObserver</code>, sem ouvir o <code>resize</code> da janela.
      </p>
    </div>
  )
}
