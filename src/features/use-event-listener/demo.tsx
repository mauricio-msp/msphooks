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
        <span className="text-muted-foreground text-sm">última tecla</span>
        <kbd className="rounded border bg-muted px-2 py-0.5 font-semibold text-lg">
          {key ?? 'nenhuma'}
        </kbd>
        <span className="text-muted-foreground text-sm">total</span>
        <span className="font-semibold text-lg tabular-nums">{count}</span>
      </div>
      <p className="text-muted-foreground text-sm">
        Pressione qualquer tecla, o listener de <code>keydown</code> na window é registrado uma vez
        e sempre chama o handler mais recente, sem re-bind a cada render.
      </p>
    </div>
  )
}
