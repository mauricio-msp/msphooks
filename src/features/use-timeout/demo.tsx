'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useTimeout } from './index'

export function Demo() {
  const [armed, setArmed] = useState(false)
  const [fired, setFired] = useState(false)

  useTimeout(
    () => {
      setFired(true)
      setArmed(false)
    },
    armed ? 2000 : null,
  )

  return (
    <div className="space-y-3">
      <p className="font-mono text-sm">
        <span className="text-muted-foreground">status = </span>
        <span className="font-semibold">
          {armed ? 'aguardando…' : fired ? 'disparou' : 'parado'}
        </span>
      </p>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setFired(false)
            setArmed(true)
          }}
        >
          Armar (2s)
        </Button>
        <Button size="sm" variant="ghost" disabled={!armed} onClick={() => setArmed(false)}>
          Cancelar
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Dispara uma vez após 2&nbsp;s. <code>delay = null</code> cancela o agendamento pendente.
      </p>
    </div>
  )
}
