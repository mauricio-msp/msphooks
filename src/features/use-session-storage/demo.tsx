'use client'

import { useId } from 'react'
import { useSessionStorage } from './index'

export function Demo() {
  const inputId = useId()
  const [name, setName] = useSessionStorage('msp-demo:name', '')

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <label htmlFor={inputId} className="text-sm text-muted-foreground">
          Digite algo e recarregue a página (mesma aba):
        </label>
        <input
          id={inputId}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Seu nome"
        />
      </div>
      <p role="status" aria-live="polite" className="font-mono text-sm">
        sessionStorage["msp-demo:name"] ={' '}
        <span className="font-semibold">{name ? `"${name}"` : "''"}</span>
      </p>
      <p className="text-sm text-muted-foreground">
        Persiste só nesta aba e some ao fechá-la, sessionStorage não sincroniza entre abas.
      </p>
    </div>
  )
}
