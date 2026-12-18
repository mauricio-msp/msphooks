'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Input } from '@/components/ui/input'
import { useDebounceValue } from './index'

const COPY = {
  pt: {
    label: 'Texto',
    placeholder: 'Digite algo rápido…',
    immediate: 'imediato',
    empty: 'vazio',
    note: 'O valor `debounced` só acompanha 500 ms depois que você para de digitar.',
  },
  en: {
    label: 'Text',
    placeholder: 'Type something fast…',
    immediate: 'immediate',
    empty: 'empty',
    note: 'The `debounced` value only catches up 500 ms after you stop typing.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [text, setText] = useState('')
  const debounced = useDebounceValue(text, 500)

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
        <dt className="text-muted-foreground">debounced</dt>
        <dd className="truncate font-semibold">{debounced || copy.empty}</dd>
      </dl>
      <DemoNote text={copy.note} />
    </div>
  )
}
