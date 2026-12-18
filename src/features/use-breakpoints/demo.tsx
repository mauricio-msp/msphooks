'use client'

import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { BREAKPOINTS, type Breakpoint, useBreakpoints } from './index'

const KEYS = Object.keys(BREAKPOINTS) as Breakpoint[]

const COPY = {
  pt: {
    note: 'Redimensione a janela, cada chip acende quando a largura cruza o breakpoint. Composto sobre `useMediaQuery`, uma query por breakpoint.',
  },
  en: {
    note: 'Resize the window: each chip lights up when the width crosses its breakpoint. Composed over `useMediaQuery`, one query per breakpoint.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const bp = useBreakpoints()

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="font-mono text-sm">
        <span className="text-muted-foreground">active = </span>
        <span className="font-semibold">{bp.active ?? '< xxs'}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {KEYS.map((key) => (
          <span
            key={key}
            data-on={bp[key]}
            className="rounded-md border px-2 py-1 font-mono text-xs text-muted-foreground data-[on=true]:border-success/40 data-[on=true]:bg-success/10 data-[on=true]:text-success"
          >
            {key} ≥ {BREAKPOINTS[key]}
          </span>
        ))}
      </div>

      <DemoNote text={copy.note} />
    </div>
  )
}
