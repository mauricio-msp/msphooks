'use client'

import { useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Input } from '@/components/ui/input'
import { useDebounceCallback } from './index'

const COPY = {
  pt: {
    label: 'Texto',
    placeholder: 'Digite rápido…',
    saved: 'salvos (debounced)',
    note: 'A ação "salvar" só roda 600 ms depois que você para de digitar, muitos eventos, uma execução.',
  },
  en: {
    label: 'Text',
    placeholder: 'Type fast…',
    saved: 'saved (debounced)',
    note: 'The "save" action only runs 600 ms after you stop typing: many events, one run.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [typed, setTyped] = useState(0)
  const [saved, setSaved] = useState(0)
  const save = useDebounceCallback(() => setSaved((s) => s + 1), 600)

  return (
    <div className="space-y-3">
      <Input
        aria-label={copy.label}
        placeholder={copy.placeholder}
        onChange={() => {
          setTyped((t) => t + 1)
          save()
        }}
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">onChange</dt>
        <dd className="font-semibold tabular-nums">{typed}</dd>
        <dt className="text-muted-foreground">{copy.saved}</dt>
        <dd className="font-semibold tabular-nums">{saved}</dd>
      </dl>
      <DemoNote text={copy.note} />
    </div>
  )
}
