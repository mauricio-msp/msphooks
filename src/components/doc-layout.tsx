import { type ReactNode, ViewTransition } from 'react'
import { TableOfContents, type TocItem } from '@/components/table-of-contents'

/** Navigation types set on <Link transitionTypes>. Untyped navigations (sidebar, search) fade. */
const PAGE_ANIMATION = {
  'nav-forward': 'nav-forward',
  'nav-back': 'nav-back',
  default: 'page-fade',
}

/** Shared two-column doc shell: centered content + sticky "On This Page" rail.
 *  Used by every documentation page so the layout stays consistent.
 *  The ViewTransition lives here (rendered by each page, not by a persistent layout)
 *  so enter/exit animations fire on every route change. */
export function DocLayout({ toc, children }: { toc: TocItem[]; children: ReactNode }) {
  return (
    <ViewTransition enter={PAGE_ANIMATION} exit={PAGE_ANIMATION} default="none">
      <div className="mx-auto flex w-full max-w-5xl gap-12 px-6 py-8">
        <article className="min-w-0 flex-1 space-y-10 pb-16 wrap-break-word">{children}</article>
        <aside className="sticky top-20 hidden h-fit w-48 shrink-0 xl:block">
          <TableOfContents items={toc} />
        </aside>
      </div>
    </ViewTransition>
  )
}
