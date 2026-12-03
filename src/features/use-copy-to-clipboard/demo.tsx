'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCopyToClipboard } from './index'

export function Demo() {
  const [text, setText] = useState('@msp/hooks')
  const [copied, copy] = useCopyToClipboard()
  const done = copied === text

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input value={text} onChange={(e) => setText(e.target.value)} />
        <Button onClick={() => copy(text)}>
          {done ? <Check /> : <Copy />}
          {done ? 'Copiado!' : 'Copiar'}
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Último copiado: <code>{copied ?? 'nada ainda'}</code>. Cole em qualquer lugar para conferir.
      </p>
    </div>
  )
}
