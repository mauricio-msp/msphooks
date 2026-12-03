'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { useDebounceValue } from './index'

export function Demo() {
  const [text, setText] = useState('')
  const debounced = useDebounceValue(text, 500)

  return (
    <div className="space-y-3">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite algo rápido…"
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">imediato</dt>
        <dd className="truncate">{text || 'vazio'}</dd>
        <dt className="text-muted-foreground">debounced</dt>
        <dd className="truncate font-semibold">{debounced || 'vazio'}</dd>
      </dl>
      <p className="text-muted-foreground text-sm">
        O valor <code>debounced</code> só acompanha 500&nbsp;ms depois que você para de digitar.
      </p>
    </div>
  )
}
