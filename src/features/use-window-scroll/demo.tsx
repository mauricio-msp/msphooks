'use client'

import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useWindowScroll } from './index'

const COPY = {
  pt: {
    note: 'Role esta página, `y` acompanha a posição vertical da janela em tempo real.',
  },
  en: {
    note: 'Scroll this page: `y` follows the vertical position of the window in real time.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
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
      <DemoNote text={copy.note} />
    </div>
  )
}
