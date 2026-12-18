'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useIntersectionObserver } from './index'

const COPY = {
  pt: {
    label: 'Área de rolagem',
    scroll: 'Role para baixo até o alvo aparecer ↓',
    visible: 'Visível',
    keep: 'Continue rolando…',
    note: 'Role a caixa, quando o alvo entra na área visível, `isIntersecting` vira `true`. É a base de lazy-load, scroll infinito e animações ao rolar.',
  },
  en: {
    label: 'Scroll area',
    scroll: 'Scroll down until the target appears ↓',
    visible: 'Visible',
    keep: 'Keep scrolling…',
    note: 'Scroll the box: when the target enters the visible area, `isIntersecting` becomes `true`. It is the base of lazy loading, infinite scroll and animations on scroll.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  // The scroll container is the observer root (kept in state so the hook re-runs
  // once it's mounted). The target uses the hook's callback ref.
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const { ref, isIntersecting } = useIntersectionObserver({ root: container, threshold: 0.9 })

  return (
    <div className="space-y-3">
      <div
        ref={setContainer}
        role="region"
        aria-label={copy.label}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="h-44 overflow-y-auto rounded-lg border bg-muted/40 p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <p className="text-muted-foreground">{copy.scroll}</p>
        <div className="h-48" />
        <div
          ref={ref}
          data-visible={isIntersecting}
          className="rounded-md border p-3 text-center font-medium transition-colors data-[visible=true]:border-success data-[visible=true]:bg-success/10 data-[visible=true]:text-success"
        >
          {isIntersecting ? copy.visible : copy.keep}
        </div>
        <div className="h-12" />
      </div>

      <p className="font-mono text-sm">
        <span className="text-muted-foreground">isIntersecting = </span>
        <span className="font-semibold">{String(isIntersecting)}</span>
      </p>

      <DemoNote text={copy.note} />
    </div>
  )
}
