'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { useThrottleValue } from './index'

export function Demo() {
  const [text, setText] = useState('')
  const throttled = useThrottleValue(text, 500)

  return (
    <div className="space-y-3">
      <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Digite rápido…" />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">imediato</dt>
        <dd className="truncate">{text || 'vazio'}</dd>
        <dt className="text-muted-foreground">throttled</dt>
        <dd className="truncate font-semibold">{throttled || 'vazio'}</dd>
      </dl>
      <p className="text-sm text-muted-foreground">
        O valor <code>throttled</code> acompanha no máximo a cada 500&nbsp;ms enquanto você digita,
        diferente do debounce, ele atualiza durante a digitação, não só no fim.
      </p>
    </div>
  )
}
