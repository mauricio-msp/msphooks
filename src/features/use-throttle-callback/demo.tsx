'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useThrottleCallback } from './index'

const COPY = {
  pt: {
    button: 'Clique à vontade',
    clicks: 'cliques',
    runs: 'execuções (throttled)',
    note: 'Clique repetidamente, a ação roda no máximo uma vez por segundo (a 1ª imediata, a última no fim da janela).',
  },
  en: {
    button: 'Click as much as you like',
    clicks: 'clicks',
    runs: 'runs (throttled)',
    note: 'Click repeatedly: the action runs at most once per second (the first right away, the last at the end of the window).',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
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
        {copy.button}
      </Button>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">{copy.clicks}</dt>
        <dd className="font-semibold tabular-nums">{clicks}</dd>
        <dt className="text-muted-foreground">{copy.runs}</dt>
        <dd className="font-semibold tabular-nums">{runs}</dd>
      </dl>
      <DemoNote text={copy.note} />
    </div>
  )
}
