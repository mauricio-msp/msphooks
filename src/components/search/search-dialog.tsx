'use client'

import { FileTextIcon, HashIcon, SearchIcon } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { HooksLogo } from '@/components/hooks-logo'
import { useLocale, useMessages } from '@/components/locale-provider'
import { isSearchShortcut } from '@/components/search/shortcut'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { localize } from '@/lib/i18n/config'
import { groupByKind, searchEntries } from '@/lib/search/search'
import type { SearchEntry } from '@/lib/search/types'
import { cn } from '@/lib/utils'

type Status = 'idle' | 'loading' | 'ready' | 'error'

function HookIcon({ className }: { className?: string }) {
  return <HooksLogo animate="none" className={className} />
}

const KIND_ICON = { page: FileTextIcon, hook: HookIcon, section: HashIcon }

const noopSubscribe = () => () => {}

function useIsMac() {
  return useSyncExternalStore(
    noopSubscribe,
    () => /mac|iphone|ipad/i.test(navigator.userAgent),
    () => false,
  )
}

function groupByLabel(entries: SearchEntry[], key: (entry: SearchEntry) => string) {
  const groups = new Map<string, SearchEntry[]>()

  for (const entry of entries) {
    const name = key(entry)
    groups.set(name, [...(groups.get(name) ?? []), entry])
  }

  return [...groups]
}

export function SearchDialog({ className }: { className?: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const isMac = useIsMac()
  const locale = useLocale()
  const { search } = useMessages()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [entries, setEntries] = useState<SearchEntry[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const pendingHash = useRef<string | null>(null)

  const load = useCallback(() => {
    setStatus('loading')

    fetch(localize('/search-index.json', locale))
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status))
        return response.json() as Promise<SearchEntry[]>
      })
      .then((data) => {
        setEntries(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [locale])

  const changeOpen = useCallback(
    (next: boolean) => {
      setOpen(next)

      if (next && (status === 'idle' || status === 'error')) load()
      if (!next) setQuery('')
    },
    [load, status],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isSearchShortcut(event)) return

      event.preventDefault()
      changeOpen(!open)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [changeOpen, open])

  const groups = useMemo(() => {
    if (query.trim()) return groupByKind(searchEntries(entries, query), search.kinds)

    return groupByLabel(
      entries.filter((e) => e.kind !== 'section'),
      (e) => e.group,
    )
  }, [entries, query, search])

  const select = (entry: SearchEntry) => {
    const [path, hash] = entry.href.split('#')
    const samePage = pathname.replace(/\/$/, '') === path.replace(/\/$/, '')

    pendingHash.current = samePage && hash ? hash : null
    changeOpen(false)

    if (!samePage) router.push(entry.href)
  }

  const scrollToPending = (event: Event) => {
    const hash = pendingHash.current
    if (!hash) return

    event.preventDefault()
    pendingHash.current = null
    history.replaceState(null, '', `#${hash}`)

    const target = document.getElementById(hash)
    if (!target) return

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    target.focus({ preventScroll: true })
  }

  return (
    <>
      <button
        type="button"
        onClick={() => changeOpen(true)}
        aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
        className={cn(
          'flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:w-56',
          className,
        )}
      >
        <SearchIcon className="size-4 shrink-0" />
        <span className="sr-only sm:not-sr-only">{search.trigger}</span>
        <kbd
          aria-hidden
          className="ml-auto hidden rounded-sm border bg-muted px-1.5 font-mono text-[11px] sm:inline"
        >
          {isMac ? '⌘K' : 'Ctrl K'}
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent
          className="top-[15%] translate-y-0 overflow-hidden p-0 sm:max-w-xl"
          showCloseButton={false}
          onCloseAutoFocus={scrollToPending}
        >
          <DialogTitle className="sr-only">{search.title}</DialogTitle>
          <DialogDescription className="sr-only">{search.description}</DialogDescription>

          <Command
            label={search.title}
            shouldFilter={false}
            className="**:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground **:[[cmdk-group]]:px-2 **:[[cmdk-item]]:px-2 **:[[cmdk-item]]:py-2.5"
          >
            <CommandInput value={query} onValueChange={setQuery} placeholder={search.placeholder} />

            {status === 'loading' ? (
              <p role="status" className="py-6 text-center text-sm text-muted-foreground">
                {search.loading}
              </p>
            ) : null}

            {status === 'error' ? (
              <p role="alert" className="py-6 text-center text-sm text-destructive">
                {search.error}
              </p>
            ) : null}

            <CommandList label={search.results} className="max-h-[min(60vh,420px)]">
              {status === 'ready' ? <CommandEmpty>{search.empty}</CommandEmpty> : null}

              {groups.map(([name, items]) => (
                <CommandGroup key={name} heading={name}>
                  {items.map((entry) => {
                    const Icon = KIND_ICON[entry.kind]

                    return (
                      <CommandItem
                        key={entry.id}
                        value={entry.id}
                        onSelect={() => select(entry)}
                        className="gap-3"
                      >
                        <Icon className="size-4 shrink-0 text-muted-foreground" />
                        <span className="min-w-0 flex-1 truncate">
                          {entry.parent ? (
                            <span className="text-muted-foreground">{entry.parent} › </span>
                          ) : null}
                          <span className={cn(entry.kind === 'hook' && 'font-mono')}>
                            {entry.title}
                          </span>
                        </span>
                        {entry.summary ? (
                          <span className="hidden max-w-[45%] truncate text-xs text-muted-foreground sm:inline">
                            {entry.summary}
                          </span>
                        ) : null}
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  )
}
