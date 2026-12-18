'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckIcon } from '@/components/icons/check'
import { CopyIcon } from '@/components/icons/copy'
import { useMessages } from '@/components/locale-provider'
import { LoopIcon } from '@/components/loop-icon'
import { Button } from '@/components/ui/button'
import { useCopyToClipboard } from '@/features/use-copy-to-clipboard'
import { cn } from '@/lib/utils'

/** Copy-to-clipboard button. The parent positions it via `className`:
 *  top-right for multi-line blocks, vertically centered for one-liners. */
export function CopyButton({ value, className }: { value: string; className?: string }) {
  const { code } = useMessages()
  const [, copyToClipboard] = useCopyToClipboard()
  const [copied, setCopied] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timeout.current), [])

  async function copy() {
    // The hook owns the clipboard write (secure-context aware); we keep the
    // transient "copied" UI state and reset it after 2s.
    if (!(await copyToClipboard(value))) return
    setCopied(true)
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      onClick={copy}
      aria-label={copied ? code.copied : code.copy}
      data-copied={copied}
      data-icon-trigger
      className={cn(
        'absolute right-2.5 border bg-background/60 text-muted-foreground opacity-0 backdrop-blur-sm group-hover/code:opacity-100 hover:text-foreground focus-visible:opacity-100',
        className,
      )}
    >
      {copied ? (
        <LoopIcon key="check" icon={CheckIcon} className="text-success" />
      ) : (
        <LoopIcon key="copy" icon={CopyIcon} />
      )}
    </Button>
  )
}
