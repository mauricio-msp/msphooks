'use client'

import { useRef } from 'react'
import { RichText } from '@/components/rich-text'
import { DemoNote } from '@/components/demo-note'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { useToggle } from '@/features/use-toggle'
import { useClickOutside } from './index'

const COPY = {
  pt: {
    open: 'Abrir caixa',
    hint: 'Clique **fora** desta caixa para fechá-la.',
    note: 'Caixa fechada.',
  },
  en: {
    open: 'Open box',
    hint: 'Click **outside** this box to close it.',
    note: 'Box closed.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [open, toggle] = useToggle(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => toggle(false))

  return (
    <div className="space-y-3">
      <Button size="sm" onClick={() => toggle(true)}>
        {copy.open}
      </Button>
      {open ? (
        <div ref={ref} className="rounded-lg border bg-muted/40 p-4 text-sm">
          <RichText text={copy.hint} />
        </div>
      ) : (
        <DemoNote text={copy.note} />
      )}
    </div>
  )
}
