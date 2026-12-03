'use client'

import { useState } from 'react'
import { useIntersectionObserver } from './index'

export function Demo() {
  // The scroll container is the observer root (kept in state so the hook re-runs
  // once it's mounted). The target uses the hook's callback ref.
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const { ref, isIntersecting } = useIntersectionObserver({ root: container, threshold: 0.9 })

  return (
    <div className="space-y-3">
      <div
        ref={setContainer}
        className="h-44 overflow-y-auto rounded-lg border bg-muted/40 p-3 text-sm"
      >
        <p className="text-muted-foreground">Role para baixo até o alvo aparecer ↓</p>
        <div className="h-48" />
        <div
          ref={ref}
          data-visible={isIntersecting}
          className="rounded-md border p-3 text-center font-medium transition-colors data-[visible=true]:border-success data-[visible=true]:bg-success/10 data-[visible=true]:text-success"
        >
          {isIntersecting ? 'Visível' : 'Continue rolando…'}
        </div>
        <div className="h-12" />
      </div>

      <p className="font-mono text-sm">
        <span className="text-muted-foreground">isIntersecting = </span>
        <span className="font-semibold">{String(isIntersecting)}</span>
      </p>

      <p className="text-muted-foreground text-sm">
        Role a caixa, quando o alvo entra na área visível, <code>isIntersecting</code> vira{' '}
        <code>true</code>. É a base de lazy-load, scroll infinito e animações ao rolar.
      </p>
    </div>
  )
}
