'use client'

import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useLocalStorage } from './index'

const COPY = {
  pt: {
    increment: 'Incrementar',
    decrement: 'Decrementar',
    reset: 'Zerar',
    note: 'Abra esta página em outra aba e incremente, o valor sincroniza entre abas via evento `storage`.',
  },
  en: {
    increment: 'Increment',
    decrement: 'Decrement',
    reset: 'Reset',
    note: 'Open this page in another tab and increment: the value syncs between tabs through the `storage` event.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [count, setCount] = useLocalStorage('msp-demo:count', 0)

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="font-mono">
        <span className="text-sm text-muted-foreground">localStorage["msp-demo:count"] = </span>
        <span className="text-2xl font-semibold tabular-nums">{count}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setCount((c) => c + 1)}>
          {copy.increment}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => c - 1)}>
          {copy.decrement}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
          {copy.reset}
        </Button>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
