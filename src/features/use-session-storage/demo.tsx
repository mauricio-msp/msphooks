'use client'

import { useId } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useSessionStorage } from './index'

const COPY = {
  pt: {
    label: 'Digite algo e recarregue a página (mesma aba):',
    placeholder: 'Seu nome',
    note: 'Persiste só nesta aba e some ao fechá-la, sessionStorage não sincroniza entre abas.',
  },
  en: {
    label: 'Type something and reload the page (same tab):',
    placeholder: 'Your name',
    note: 'It stays only in this tab and is gone when you close it: sessionStorage does not sync between tabs.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const inputId = useId()
  const [name, setName] = useSessionStorage('msp-demo:name', '')

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <label htmlFor={inputId} className="text-sm text-muted-foreground">
          {copy.label}
        </label>
        <input
          id={inputId}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder={copy.placeholder}
        />
      </div>
      <p role="status" aria-live="polite" className="font-mono text-sm">
        sessionStorage["msp-demo:name"] ={' '}
        <span className="font-semibold">{name ? `"${name}"` : "''"}</span>
      </p>
      <DemoNote text={copy.note} />
    </div>
  )
}
