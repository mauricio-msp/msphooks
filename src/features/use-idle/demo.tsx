'use client'

import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useIdle } from './index'

const COPY = {
  pt: {
    idle: 'Inativo. Mexa o mouse para voltar.',
    active: 'Ativo',
    note: 'Vira `idle` após 3 s sem `mousemove`, `keydown`, `scroll` etc. Qualquer atividade rearma o timer.',
  },
  en: {
    idle: 'Idle. Move the mouse to come back.',
    active: 'Active',
    note: 'Becomes `idle` after 3 s without `mousemove`, `keydown`, `scroll` and so on. Any activity restarts the timer.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const idle = useIdle(3000)

  return (
    <div className="space-y-3">
      <div
        data-idle={idle}
        className="grid h-24 place-items-center rounded-lg border bg-muted/40 text-sm transition-colors data-[idle=true]:border-amber-500/40 data-[idle=true]:bg-amber-500/10 data-[idle=true]:text-amber-600"
      >
        {idle ? copy.idle : copy.active}
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
