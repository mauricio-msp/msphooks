'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Input } from '@/components/ui/input'
import { useThrottleValue } from './index'

const COPY = {
  pt: {
    label: 'Texto',
    placeholder: 'Digite rápido…',
    immediate: 'imediato',
    empty: 'vazio',
    note: 'O valor `throttled` acompanha no máximo a cada 500 ms enquanto você digita, diferente do debounce, ele atualiza durante a digitação, não só no fim.',
  },
  en: {
    label: 'Text',
    placeholder: 'Type fast…',
    immediate: 'immediate',
    empty: 'empty',
    note: 'The `throttled` value follows at most every 500 ms while you type. Unlike debounce, it updates while you are typing, not only at the end.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [text, setText] = useState('')
  const throttled = useThrottleValue(text, 500)

  return (
    <div className="space-y-3">
      <Input
        aria-label={copy.label}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={copy.placeholder}
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">{copy.immediate}</dt>
        <dd className="truncate">{text || copy.empty}</dd>
        <dt className="text-muted-foreground">throttled</dt>
        <dd className="truncate font-semibold">{throttled || copy.empty}</dd>
      </dl>
      <DemoNote text={copy.note} />
    </div>
  )
}
