'use client'

import { ArrowDown, ArrowUp, Send, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { useWebSocket } from './index'

const LABELS = ['Conectando', 'Aberto', 'Fechando', 'Fechado'] as const

interface LogEntry {
  dir: 'out' | 'in'
  text: string
}

export function Demo() {
  const [text, setText] = useState('Olá, @msp/hooks')
  const [log, setLog] = useState<LogEntry[]>([])
  // onMessage sees EVERY message, so the log never skips one.
  const { readyState, send } = useWebSocket('wss://ws.postman-echo.com/raw', {
    onMessage: (event) =>
      setLog((entries) => [...entries, { dir: 'in' as const, text: String(event.data) }].slice(-6)),
  })
  const [everOpen, setEverOpen] = useState(false)
  const open = readyState === 1
  // Closed without ever opening = couldn't reach the echo server (offline, the
  // network blocks it, or the public server is down).
  const failed = readyState === 3 && !everOpen

  // Derived during render (no effect): remember that the socket opened once.
  if (open && !everOpen) setEverOpen(true)

  function handleSend() {
    if (send(text)) {
      setLog((entries) => [...entries, { dir: 'out' as const, text }].slice(-6))
    }
  }

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-center gap-3">
        <span
          aria-hidden="true"
          data-state={open ? 'open' : 'closed'}
          className="size-3 rounded-full bg-muted-foreground data-[state=open]:bg-success"
        />
        <span className="font-mono text-sm">
          readyState = <span className="font-semibold">{readyState}</span> ({LABELS[readyState]})
        </span>
      </div>

      {failed ? (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-destructive text-sm">
          <WifiOff className="size-4 shrink-0" />
          <span>
            Não foi possível conectar ao echo público. Precisa de internet (e o servidor precisa
            estar no ar). O hook funciona; foi a rede da demo que falhou.
          </span>
        </div>
      ) : null}

      <div className="flex gap-2">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <Button disabled={!open} onClick={handleSend}>
          <Send />
          Enviar
        </Button>
      </div>

      <ul className="min-h-24 space-y-1 rounded-lg border bg-muted/40 p-3 font-mono text-sm">
        {log.length === 0 ? (
          <li className="text-muted-foreground">Aguardando mensagens…</li>
        ) : (
          log.map((entry, i) => (
            <li
              key={i}
              className={cn(
                'flex items-center gap-2',
                entry.dir === 'out' ? 'text-foreground' : 'text-primary',
              )}
            >
              {entry.dir === 'out' ? (
                <ArrowUp className="size-3.5 shrink-0" />
              ) : (
                <ArrowDown className="size-3.5 shrink-0" />
              )}
              <span className="truncate">{entry.text}</span>
            </li>
          ))
        )}
      </ul>

      <p className="text-muted-foreground text-sm">
        Conecta a um echo público (<code>wss://ws.postman-echo.com/raw</code>): cada mensagem
        enviada (
        <ArrowUp className="inline size-3" />) volta como eco (
        <ArrowDown className="inline size-3" />
        ). A conexão é compartilhada: dois pontos da UI nesta URL usam o mesmo socket.
      </p>
    </div>
  )
}
