'use client'

import { useEffect, useState } from 'react'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { useDocumentVisibility } from './index'

function format(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const COPY = {
  pt: {
    counting: 'contando…',
    paused: 'pausado (aba oculta)',
    note: 'Este cronômetro conta o tempo em que a aba esteve **visível**. Troque de aba ou minimize a janela por alguns segundos e volte, ele pausou enquanto `visibilityState` era `hidden` e retomou ao voltar.',
  },
  en: {
    counting: 'counting…',
    paused: 'paused (tab hidden)',
    note: 'This timer counts how long the tab was **visible**. Switch tabs or minimize the window for a few seconds and come back: it paused while `visibilityState` was `hidden` and resumed when you returned.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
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
        <span className="font-mono text-3xl font-semibold tabular-nums">{format(seconds)}</span>
        <span className="text-sm text-muted-foreground">
          {visible ? copy.counting : copy.paused}
        </span>
      </div>
      <DemoNote text={copy.note} />
    </div>
  )
}
