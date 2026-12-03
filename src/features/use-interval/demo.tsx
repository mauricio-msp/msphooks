'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useInterval } from './index'

export function Demo() {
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
          {running ? 'Pausar' : 'Retomar'}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
          Zerar
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Incrementa a cada 500&nbsp;ms. <code>delay = null</code> pausa sem desmontar o componente.
      </p>
    </div>
  )
}
