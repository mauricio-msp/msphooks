'use client'

import { Button } from '@/components/ui/button'
import { useLocalStorage } from './index'

export function Demo() {
  const [count, setCount] = useLocalStorage('msp-demo:count', 0)

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="font-mono">
        <span className="text-sm text-muted-foreground">localStorage["msp-demo:count"] = </span>
        <span className="text-2xl font-semibold tabular-nums">{count}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setCount((c) => c + 1)}>
          Incrementar
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => c - 1)}>
          Decrementar
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
          Zerar
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Abra esta página em outra aba e incremente, o valor sincroniza entre abas via evento{' '}
        <code>storage</code>.
      </p>
    </div>
  )
}
