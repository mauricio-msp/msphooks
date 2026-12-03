import { CopyButton } from '@/components/copy-button'
import { type CodeLang, highlight } from '@/lib/highlight'
import { cn } from '@/lib/utils'

interface CodeBlockProps {
  code: string
  lang?: CodeLang
  className?: string
  /** Optional file path shown above the code. */
  filename?: string
  /** Hide the copy button (e.g. for the one-line signature). */
  copyable?: boolean
}

export async function CodeBlock({
  code,
  lang = 'tsx',
  className,
  filename,
  copyable = true,
}: CodeBlockProps) {
  const trimmed = code.trim()
  const html = await highlight(trimmed, lang)
  const singleLine = !trimmed.includes('\n')

  return (
    <figure
      data-line={singleLine ? 'single' : 'multi'}
      className={cn('group/code relative overflow-hidden rounded-lg border bg-code', className)}
    >
      {filename ? (
        <figcaption className="border-b px-4 py-2 font-mono text-xs text-muted-foreground">
          {filename}
        </figcaption>
      ) : null}
      <div className="relative">
        {copyable ? (
          <CopyButton
            value={trimmed}
            className="top-2.5 group-data-[line=single]/code:top-1/2 group-data-[line=single]/code:-translate-y-1/2"
          />
        ) : null}
        <div
          className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed"
          // Shiki output, generated locally at build time from our own source.
          // oxlint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </figure>
  )
}
