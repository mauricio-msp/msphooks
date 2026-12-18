'use client'

import { useEffect, useState } from 'react'
import { useMessages } from '@/components/locale-provider'
import { cn } from '@/lib/utils'

export interface TocItem {
  id: string
  label: string
}

/** "On This Page" rail with scroll-spy. Highlights the section nearest the top. */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const { nav } = useMessages()
  const [activeId, setActiveId] = useState<string | undefined>(items[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      // Trigger when a heading sits in the top quarter of the viewport.
      { rootMargin: '-80px 0px -75% 0px' },
    )
    for (const item of items) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  return (
    <nav aria-label={nav.onThisPage} className="text-sm">
      <p className="mb-3 text-sm font-medium">{nav.onThisPage}</p>
      <ul className="space-y-2 border-l">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-active={activeId === item.id}
              className={cn(
                '-ml-px block border-l border-transparent pl-4 text-muted-foreground transition-colors hover:text-foreground',
                'data-[active=true]:border-primary data-[active=true]:font-medium data-[active=true]:text-primary',
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
