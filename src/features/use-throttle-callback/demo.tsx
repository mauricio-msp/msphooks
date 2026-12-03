'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useThrottleCallback } from './index'

export function Demo() {
  const [clicks, setClicks] = useState(0)
  const [runs, setRuns] = useState(0)
  const run = useThrottleCallback(() => setRuns((r) => r + 1), 1000)

  return (
    <div className="space-y-3">
      <Button
        size="sm"
        onClick={() => {
          setClicks((c) => c + 1)
          run()
        }}
      >
        Clique à vontade
      </Button>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">cliques</dt>
        <dd className="font-semibold tabular-nums">{clicks}</dd>
        <dt className="text-muted-foreground">execuções (throttled)</dt>
        <dd className="font-semibold tabular-nums">{runs}</dd>
      </dl>
      <p className="text-sm text-muted-foreground">
        Clique repetidamente, a ação roda no máximo uma vez por segundo (a 1ª imediata, a última no
        fim da janela).
      </p>
    </div>
  )
}
