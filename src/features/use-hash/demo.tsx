'use client'

import { Button } from '@/components/ui/button'
import { useHash } from './index'

export function Demo() {
  const hash = useHash()

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="font-mono">
        <span className="text-sm text-muted-foreground">location.hash = </span>
        <span className="text-2xl font-semibold">"{hash}"</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => (window.location.hash = 'section-1')}>
          #section-1
        </Button>
        <Button size="sm" onClick={() => (window.location.hash = 'section-2')}>
          #section-2
        </Button>
        <Button size="sm" variant="ghost" onClick={() => (window.location.hash = '')}>
          Limpar
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Clique nos botões, o hook reflete o <code>#hash</code> da URL via evento{' '}
        <code>hashchange</code>.
      </p>
    </div>
  )
}
