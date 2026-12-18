'use client'

import { useId, useState } from 'react'
import { useCopy } from '@/components/locale-provider'
import { cn } from '@/lib/utils'
import { useMediaQuery } from './index'

const PRESETS = [
  '(prefers-color-scheme: dark)',
  '(prefers-reduced-motion: reduce)',
  '(min-width: 768px)',
  '(orientation: landscape)',
] as const

function QueryRow({ query }: { query: string }) {
  const matches = useMediaQuery(query)
  return (
    <li className="flex items-center justify-between gap-4 rounded-md border bg-muted/30 px-3 py-2">
      <code className="text-xs sm:text-sm">{query}</code>
      <span
        role="status"
        data-matches={matches}
        className={cn(
          'shrink-0 rounded-sm px-2 py-0.5 font-mono text-xs font-semibold',
          'bg-muted text-muted-foreground data-[matches=true]:bg-success/15 data-[matches=true]:text-success',
        )}
      >
        {String(matches)}
      </span>
    </li>
  )
}

const COPY = {
  pt: {
    label: 'Sua própria query, redimensione a janela ou troque o tema do SO para vê-la mudar:',
  },
  en: {
    label: 'Your own query. Resize the window or switch the system theme to see it change:',
  },
}

export function Demo() {
  const copy = useCopy(COPY)
  const inputId = useId()
  const [custom, setCustom] = useState('(min-width: 1024px)')

  return (
    <div className="space-y-4">
      <ul className="space-y-2">
        {PRESETS.map((query) => (
          <QueryRow key={query} query={query} />
        ))}
      </ul>

      <div className="space-y-2">
        <label htmlFor={inputId} className="text-sm text-muted-foreground">
          {copy.label}
        </label>
        <input
          id={inputId}
          value={custom}
          onChange={(event) => setCustom(event.target.value)}
          spellCheck={false}
          className="w-full rounded-md border bg-background px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {custom.trim() ? (
          <ul>
            <QueryRow query={custom.trim()} />
          </ul>
        ) : null}
      </div>
    </div>
  )
}
