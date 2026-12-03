'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/*
 * </msp> badge: a pill with shiny text. Colors come from the app theme
 * (--muted-foreground for the text, --primary mixed with --foreground for the shine),
 * so it fits any shadcn app.
 * The shine waits until the badge is on screen, crosses twice (under 5s, WCAG 2.2.2),
 * and replays on hover or focus. Reduced motion keeps the plain text.
 */
const CSS = `
.msp-shine {
  --msp-shine-width: 80px;
  /* primary pulled toward the text color: darker than the base in light themes, brighter in dark ones */
  --msp-shine-color: color-mix(in oklch, var(--primary) 55%, var(--foreground));
  /* solid text color underneath, the shine band on top; both clipped to the glyphs */
  color: transparent;
  background:
    linear-gradient(90deg, transparent, var(--msp-shine-color) 50%, transparent)
      calc(-100% - var(--msp-shine-width)) 0 / var(--msp-shine-width) 100% no-repeat,
    var(--muted-foreground);
  background-clip: text;
  -webkit-background-clip: text;
}
.msp-badge[data-play] .msp-shine {
  animation: msp-shine 2.2s cubic-bezier(0.45, 0, 0.55, 1) 2;
}
.msp-badge:is(:hover, :focus-visible) .msp-shine {
  animation: msp-shine-r 2.2s cubic-bezier(0.45, 0, 0.55, 1) 1;
}
@keyframes msp-shine {
  from { background-position: calc(-100% - var(--msp-shine-width)) 0, 0 0; }
  to { background-position: calc(100% + var(--msp-shine-width)) 0, 0 0; }
}
@keyframes msp-shine-r {
  from { background-position: calc(-100% - var(--msp-shine-width)) 0, 0 0; }
  to { background-position: calc(100% + var(--msp-shine-width)) 0, 0 0; }
}
@media (prefers-reduced-motion: reduce) {
  .msp-badge .msp-shine { animation: none !important; }
}
`

export function MspBadge({ href, className }: { href: string; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const badge = ref.current
    if (!badge) return
    const play = () => badge.setAttribute('data-play', '')
    if (!('IntersectionObserver' in window)) return play()

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          play()
          observer.disconnect()
        }
      },
      { threshold: 1 },
    )
    observer.observe(badge)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Desenvolvido por Maurício de Souza Porfírio"
      className={cn(
        'msp-badge inline-flex items-center rounded-full border bg-muted/50 px-4 py-1.5 text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    >
      <style href="msp-badge" precedence="default">
        {CSS}
      </style>
      <span className="msp-shine inline-flex items-center gap-1.5">
        <span>desenvolvido por</span>
        <span className="font-mono font-semibold">&lt;/msp&gt;</span>
      </span>
    </a>
  )
}
