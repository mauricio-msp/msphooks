'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { usePrevious } from './index'

export function Demo() {
  const [count, setCount] = useState(0)
  const [renders, setRenders] = useState(0)
  const previous = usePrevious(count)

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-baseline gap-2 font-mono">
        <span className="text-muted-foreground text-sm">anterior</span>
        <span className="font-semibold text-2xl tabular-nums">{previous ?? 'nenhum'}</span>
        <span className="text-muted-foreground">→</span>
        <span className="text-muted-foreground text-sm">atual</span>
        <span className="font-semibold text-2xl tabular-nums">{count}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setCount((c) => c + 1)}>
          +1
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => c - 1)}>
          -1
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setRenders((r) => r + 1)}>
          Re-render sem mudar o valor ({renders})
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Re-renders que não mudam o valor não apagam o anterior.
      </p>
    </div>
  )
}
