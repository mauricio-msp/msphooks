'use client'

import { useIdle } from './index'

export function Demo() {
  const idle = useIdle(3000)

  return (
    <div className="space-y-3">
      <div
        data-idle={idle}
        className="grid h-24 place-items-center rounded-lg border bg-muted/40 text-sm transition-colors data-[idle=true]:border-amber-500/40 data-[idle=true]:bg-amber-500/10 data-[idle=true]:text-amber-600"
      >
        {idle ? 'Inativo. Mexa o mouse para voltar.' : 'Ativo'}
      </div>
      <p className="text-sm text-muted-foreground">
        Vira <code>idle</code> após 3&nbsp;s sem <code>mousemove</code>, <code>keydown</code>,{' '}
        <code>scroll</code> &c. Qualquer atividade rearma o timer.
      </p>
    </div>
  )
}
