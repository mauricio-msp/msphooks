'use client'

import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useResizeObserver } from './index'

const COPY = {
  pt: {
    label: 'Campo para redimensionar',
    drag: 'Arraste o canto inferior direito para redimensionar.',
    size: 'tamanho',
    measuring: 'medindo',
    note: 'Redimensione o campo acima pelo canto inferior direito. O tamanho reage via `ResizeObserver`, sem ouvir o `resize` da janela.',
  },
  en: {
    label: 'Field to resize',
    drag: 'Drag the bottom right corner to resize.',
    size: 'size',
    measuring: 'measuring',
    note: 'Resize the field above by its bottom right corner. The size follows through `ResizeObserver`, without listening to the `resize` of the window.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const { ref, size } = useResizeObserver()

  return (
    <div className="space-y-3">
      <textarea
        aria-label={copy.label}
        ref={ref}
        defaultValue={copy.drag}
        className="box-border block h-24 max-h-64 w-full max-w-full resize rounded-lg border bg-muted/40 p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <p className="font-mono text-sm">
        <span className="text-muted-foreground">{copy.size} = </span>
        <span className="font-semibold tabular-nums">
          {size ? `${Math.round(size.width)} × ${Math.round(size.height)} px` : copy.measuring}
        </span>
      </p>
      <DemoNote text={copy.note} />
    </div>
  )
}
