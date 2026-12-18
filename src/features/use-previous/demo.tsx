'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { usePrevious } from './index'

const COPY = {
  pt: {
    previous: 'anterior',
    none: 'nenhum',
    current: 'atual',
    rerender: 'Re-render sem mudar o valor',
    note: 'Re-renders que não mudam o valor não apagam o anterior.',
  },
  en: {
    previous: 'previous',
    none: 'none',
    current: 'current',
    rerender: 'Re-render, same value',
    note: 'Renders that do not change the value do not erase the previous one.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [count, setCount] = useState(0)
  const [renders, setRenders] = useState(0)
  const previous = usePrevious(count)

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-baseline gap-2 font-mono">
        <span className="text-sm text-muted-foreground">{copy.previous}</span>
        <span className="text-2xl font-semibold tabular-nums">{previous ?? copy.none}</span>
        <span className="text-muted-foreground">→</span>
        <span className="text-sm text-muted-foreground">{copy.current}</span>
        <span className="text-2xl font-semibold tabular-nums">{count}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setCount((c) => c + 1)}>
          +1
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => c - 1)}>
          -1
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setRenders((r) => r + 1)}>
          {copy.rerender} ({renders})
        </Button>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
