'use client'

import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { useFullscreen } from './index'

export function Demo() {
  const ref = useRef<HTMLDivElement>(null)
  const { supported, isFullscreen, toggle } = useFullscreen(ref)

  return (
    <div className="space-y-3">
      <div
        ref={ref}
        className="flex min-h-24 items-center justify-center rounded-md border bg-muted/40 p-6"
      >
        <span className="font-mono text-sm">{isFullscreen ? 'em tela cheia' : 'caixa normal'}</span>
      </div>
      <Button size="sm" disabled={!supported} onClick={() => toggle()}>
        {isFullscreen ? 'Sair da tela cheia' : 'Entrar em tela cheia'}
      </Button>
      {!supported && <p className="text-muted-foreground text-sm">Fullscreen API não suportada.</p>}
      <p className="text-muted-foreground text-sm">
        `isFullscreen` é um booleano lido de `document.fullscreenElement`; `enter/exit/toggle` são
        métodos estáveis fora do snapshot.
      </p>
    </div>
  )
}
