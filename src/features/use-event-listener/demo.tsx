'use client'

import { useState } from 'react'
import { useEventListener } from './index'

export function Demo() {
  const [key, setKey] = useState<string | null>(null)
  const [count, setCount] = useState(0)

  // Inline handler, it never re-binds the listener (the hook keeps it in a ref).
  useEventListener('keydown', (event) => {
    setKey(event.key)
    setCount((c) => c + 1)
  })

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-baseline gap-3 font-mono">
        <span className="text-sm text-muted-foreground">última tecla</span>
        <kbd className="rounded-sm border bg-muted px-2 py-0.5 text-lg font-semibold">
          {key ?? 'nenhuma'}
        </kbd>
        <span className="text-sm text-muted-foreground">total</span>
        <span className="text-lg font-semibold tabular-nums">{count}</span>
      </div>
      <p className="text-sm text-muted-foreground">
        Pressione qualquer tecla, o listener de <code>keydown</code> na window é registrado uma vez
        e sempre chama o handler mais recente, sem re-bind a cada render.
      </p>
    </div>
  )
}
