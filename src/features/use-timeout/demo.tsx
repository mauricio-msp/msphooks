'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useTimeout } from './index'

const COPY = {
  pt: {
    waiting: 'aguardando…',
    fired: 'disparou',
    stopped: 'parado',
    start: 'Armar (2s)',
    cancel: 'Cancelar',
    note: 'Dispara uma vez após 2 s. `delay = null` cancela o agendamento pendente.',
  },
  en: {
    waiting: 'waiting…',
    fired: 'fired',
    stopped: 'stopped',
    start: 'Start (2s)',
    cancel: 'Cancel',
    note: 'Fires once after 2 s. `delay = null` cancels the pending run.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [armed, setArmed] = useState(false)
  const [fired, setFired] = useState(false)

  useTimeout(
    () => {
      setFired(true)
      setArmed(false)
    },
    armed ? 2000 : null,
  )

  return (
    <div className="space-y-3">
      <p className="font-mono text-sm">
        <span className="text-muted-foreground">status = </span>
        <span className="font-semibold">
          {armed ? copy.waiting : fired ? copy.fired : copy.stopped}
        </span>
      </p>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setFired(false)
            setArmed(true)
          }}
        >
          {copy.start}
        </Button>
        <Button size="sm" variant="ghost" disabled={!armed} onClick={() => setArmed(false)}>
          {copy.cancel}
        </Button>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
