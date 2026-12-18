'use client'

import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useWindowSize } from './index'

const COPY = {
  pt: {
    note: 'Redimensione a janela do navegador. O objeto retornado só ganha nova referência quando `width` ou `height` realmente mudam.',
  },
  en: {
    note: 'Resize the browser window. The returned object only gets a new reference when `width` or `height` really change.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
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
      <DemoNote text={copy.note} />
    </div>
  )
}
