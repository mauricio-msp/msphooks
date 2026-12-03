import { Fragment } from 'react'

/**
 * Renders prose with `inline code` and **bold** spans. Keeps docs authoring
 * simple: metadata stays plain strings, no markdown engine needed.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)

  return (
    <>
      {parts.map((part, index) => {
        // Parts come from a stable split of static text, so the index is a stable key.
        const key = `${index}-${part.length}`

        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={key}
              className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground"
            >
              {part.slice(1, -1)}
            </code>
          )
        }

        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={key} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          )
        }

        return <Fragment key={key}>{part}</Fragment>
      })}
    </>
  )
}
