'use client'

import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useHash } from './index'

const COPY = {
  pt: {
    clear: 'Limpar',
    note: 'Clique nos botões, o hook reflete o `#hash` da URL via evento `hashchange`.',
  },
  en: {
    clear: 'Clear',
    note: 'Click the buttons: the hook follows the `#hash` of the URL through the `hashchange` event.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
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
          {copy.clear}
        </Button>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
