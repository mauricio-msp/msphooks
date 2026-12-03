'use client'

import { BREAKPOINTS, type Breakpoint, useBreakpoints } from './index'

const KEYS = Object.keys(BREAKPOINTS) as Breakpoint[]

export function Demo() {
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

      <p className="text-muted-foreground text-sm">
        Redimensione a janela, cada chip acende quando a largura cruza o breakpoint. Composto sobre{' '}
        <code>useMediaQuery</code>, uma query por breakpoint.
      </p>
    </div>
  )
}
