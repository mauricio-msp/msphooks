import type { ReactNode } from 'react'
import { TableOfContents, type TocItem } from '@/components/table-of-contents'

/** Shared two-column doc shell: centered content + sticky "On This Page" rail.
 *  Used by every documentation page so the layout stays consistent. */
export function DocLayout({ toc, children }: { toc: TocItem[]; children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-5xl gap-12 px-6 py-8">
      <article className="min-w-0 flex-1 space-y-10 pb-16">{children}</article>
      <aside className="sticky top-20 hidden h-fit w-48 shrink-0 xl:block">
        <TableOfContents items={toc} />
      </aside>
    </div>
  )
}
