'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { useCopy } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCopyToClipboard } from './index'

const COPY = {
  pt: {
    label: 'Texto para copiar',
    copy: 'Copiar',
    copied: 'Copiado!',
    last: 'Último copiado:',
    none: 'nada ainda',
    check: 'Cole em qualquer lugar para conferir.',
  },
  en: {
    label: 'Text to copy',
    copy: 'Copy',
    copied: 'Copied!',
    last: 'Last copied:',
    none: 'nothing yet',
    check: 'Paste it anywhere to check.',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const [text, setText] = useState('@msp/hooks')
  const [copied, copyText] = useCopyToClipboard()
  const done = copied === text

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input aria-label={copy.label} value={text} onChange={(e) => setText(e.target.value)} />
        <Button onClick={() => copyText(text)}>
          {done ? <Check /> : <Copy />}
          {done ? copy.copied : copy.copy}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        {copy.last} <code>{copied ?? copy.none}</code>. {copy.check}
      </p>
    </div>
  )
}
