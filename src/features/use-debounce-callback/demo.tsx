'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { useDebounceCallback } from './index'

export function Demo() {
  const [typed, setTyped] = useState(0)
  const [saved, setSaved] = useState(0)
  const save = useDebounceCallback(() => setSaved((s) => s + 1), 600)

  return (
    <div className="space-y-3">
      <Input
        placeholder="Digite rápido…"
        onChange={() => {
          setTyped((t) => t + 1)
          save()
        }}
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">onChange</dt>
        <dd className="font-semibold tabular-nums">{typed}</dd>
        <dt className="text-muted-foreground">salvos (debounced)</dt>
        <dd className="font-semibold tabular-nums">{saved}</dd>
      </dl>
      <p className="text-sm text-muted-foreground">
        A ação "salvar" só roda 600&nbsp;ms depois que você para de digitar, muitos eventos, uma
        execução.
      </p>
    </div>
  )
}
