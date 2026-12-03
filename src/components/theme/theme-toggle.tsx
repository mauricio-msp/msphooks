'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { MonitorCheckIcon } from '@/components/icons/monitor-check'
import { MoonIcon } from '@/components/icons/moon'
import { SunIcon } from '@/components/icons/sun'
import { LoopIcon } from '@/components/loop-icon'
import { cn } from '@/lib/utils'

const OPTIONS = [
  { value: 'light', label: 'Tema claro', Icon: SunIcon },
  { value: 'dark', label: 'Tema escuro', Icon: MoonIcon },
  { value: 'system', label: 'Tema do sistema', Icon: MonitorCheckIcon },
] as const

// The stored theme is only known on the client. Reading "am I on the client?"
// through useSyncExternalStore gives false on the server and during hydration,
// then true, without a mount effect and without a hydration mismatch.
const noopSubscribe = () => () => {}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
  const active = isClient ? theme : undefined

  return (
    <div
      role="radiogroup"
      aria-label="Tema"
      className={cn('flex gap-0.5 rounded-full border p-0.5', className)}
    >
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={active === value}
          aria-label={label}
          title={label}
          onClick={() => setTheme(value)}
          data-icon-trigger
          className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-checked:bg-muted aria-checked:text-foreground"
        >
          <LoopIcon icon={Icon} />
        </button>
      ))}
    </div>
  )
}
