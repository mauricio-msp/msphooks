'use client'

import { useRef } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useFullscreen } from './index'

const COPY = {
  pt: {
    on: 'em tela cheia',
    off: 'caixa normal',
    exit: 'Sair da tela cheia',
    enter: 'Entrar em tela cheia',
    unsupported: 'Fullscreen API não suportada.',
    note: '`isFullscreen` é um booleano lido de `document.fullscreenElement`; `enter/exit/toggle` são métodos estáveis fora do snapshot.',
  },
  en: {
    on: 'full screen',
    off: 'normal box',
    exit: 'Exit full screen',
    enter: 'Enter full screen',
    unsupported: 'The Fullscreen API is not supported.',
    note: '`isFullscreen` is a boolean read from `document.fullscreenElement`; `enter/exit/toggle` are stable methods outside the snapshot.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const ref = useRef<HTMLDivElement>(null)
  const { supported, isFullscreen, toggle } = useFullscreen(ref)

  return (
    <div className="space-y-3">
      <div
        ref={ref}
        className="flex min-h-24 items-center justify-center rounded-md border bg-muted/40 p-6"
      >
        <span className="font-mono text-sm">{isFullscreen ? copy.on : copy.off}</span>
      </div>
      <Button size="sm" disabled={!supported} onClick={() => toggle()}>
        {isFullscreen ? copy.exit : copy.enter}
      </Button>
      {!supported && <DemoNote text={copy.unsupported} />}
      <DemoNote text={copy.note} />
    </div>
  )
}
