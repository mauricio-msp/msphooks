'use client'

import { useEffect, useState } from 'react'
import { useDocumentVisibility } from './index'

function format(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function Demo() {
  const visibility = useDocumentVisibility()
  const visible = visibility === 'visible'
  const [seconds, setSeconds] = useState(0)

  // The interval only runs while the tab is visible: the effect re-subscribes
  // whenever `visible` flips, so hiding the tab clears it and showing it again
  // restarts the tick. That's the visibility signal made tangible.
  useEffect(() => {
    if (!visible) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [visible])

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-center gap-3">
        <span
          aria-hidden="true"
          data-state={visible ? 'visible' : 'hidden'}
          className="size-3 rounded-full bg-muted-foreground data-[state=visible]:bg-success"
        />
        <span className="font-mono font-semibold text-3xl tabular-nums">{format(seconds)}</span>
        <span className="text-muted-foreground text-sm">
          {visible ? 'contando…' : 'pausado (aba oculta)'}
        </span>
      </div>
      <p className="text-muted-foreground text-sm">
        Este cronômetro conta o tempo em que a aba esteve <strong>visível</strong>. Troque de aba ou
        minimize a janela por alguns segundos e volte, ele pausou enquanto{' '}
        <code>visibilityState</code> era <code>hidden</code> e retomou ao voltar.
      </p>
    </div>
  )
}
