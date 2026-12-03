'use client'

import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { useToggle } from '@/features/use-toggle'
import { useClickOutside } from './index'

export function Demo() {
  const [open, toggle] = useToggle(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => toggle(false))

  return (
    <div className="space-y-3">
      <Button size="sm" onClick={() => toggle(true)}>
        Abrir caixa
      </Button>
      {open ? (
        <div ref={ref} className="rounded-lg border bg-muted/40 p-4 text-sm">
          Clique <strong>fora</strong> desta caixa para fechá-la.
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Caixa fechada.</p>
      )}
    </div>
  )
}
