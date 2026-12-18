'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useEventListener } from './index'

const COPY = {
  pt: {
    lastKey: 'última tecla',
    none: 'nenhuma',
    note: 'Pressione qualquer tecla, o listener de `keydown` na window é registrado uma vez e sempre chama o handler mais recente, sem re-bind a cada render.',
  },
  en: {
    lastKey: 'last key',
    none: 'none',
    note: 'Press any key: the `keydown` listener on window is registered once and always calls the latest handler, without a new bind on every render.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [key, setKey] = useState<string | null>(null)
  const [count, setCount] = useState(0)

  // Inline handler, it never re-binds the listener (the hook keeps it in a ref).
  useEventListener('keydown', (event) => {
    setKey(event.key)
    setCount((c) => c + 1)
  })

  return (
    <div className="space-y-3">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-baseline gap-3 font-mono"
      >
        <span className="text-sm text-muted-foreground">{copy.lastKey}</span>
        <kbd className="rounded-sm border bg-muted px-2 py-0.5 text-lg font-semibold">
          {key ?? copy.none}
        </kbd>
        <span className="text-sm text-muted-foreground">total</span>
        <span className="text-lg font-semibold tabular-nums">{count}</span>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
