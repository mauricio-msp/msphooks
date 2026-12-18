'use client'

import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useToggle } from './index'

const COPY = {
  pt: {
    toggle: 'Alternar',
    on: 'Ligar',
    off: 'Desligar',
  },
  en: {
    toggle: 'Toggle',
    on: 'Turn on',
    off: 'Turn off',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [on, toggle] = useToggle()

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-center gap-3">
        <span
          aria-hidden="true"
          data-state={on ? 'on' : 'off'}
          className="size-3 rounded-full bg-muted-foreground data-[state=on]:bg-success"
        />
        <span className="font-mono text-lg font-semibold">{on ? 'on' : 'off'}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => toggle()}>
          {copy.toggle}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => toggle(true)}>
          {copy.on}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => toggle(false)}>
          {copy.off}
        </Button>
      </div>
    </div>
  )
}
