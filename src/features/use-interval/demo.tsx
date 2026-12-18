'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useInterval } from './index'

const COPY = {
  pt: {
    pause: 'Pausar',
    resume: 'Retomar',
    reset: 'Zerar',
    note: 'Incrementa a cada 500 ms. `delay = null` pausa sem desmontar o componente.',
  },
  en: {
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Reset',
    note: 'Counts every 500 ms. `delay = null` pauses it without unmounting the component.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [count, setCount] = useState(0)
  const [delay, setDelay] = useState<number | null>(500)

  useInterval(() => setCount((c) => c + 1), delay)

  const running = delay !== null

  return (
    <div className="space-y-3">
      <p className="font-mono text-sm">
        <span className="text-muted-foreground">count = </span>
        <span className="font-semibold tabular-nums">{count}</span>
      </p>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setDelay(running ? null : 500)}>
          {running ? copy.pause : copy.resume}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
          {copy.reset}
        </Button>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
