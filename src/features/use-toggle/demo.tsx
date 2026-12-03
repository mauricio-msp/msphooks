'use client'

import { Button } from '@/components/ui/button'
import { useToggle } from './index'

export function Demo() {
  const [on, toggle] = useToggle()

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-center gap-3">
        <span
          aria-hidden="true"
          data-state={on ? 'on' : 'off'}
          className="size-3 rounded-full bg-muted-foreground data-[state=on]:bg-success"
        />
        <span className="font-mono font-semibold text-lg">{on ? 'on' : 'off'}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => toggle()}>
          Alternar
        </Button>
        <Button size="sm" variant="secondary" onClick={() => toggle(true)}>
          Ligar
        </Button>
        <Button size="sm" variant="ghost" onClick={() => toggle(false)}>
          Desligar
        </Button>
      </div>
    </div>
  )
}
