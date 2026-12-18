import { meta as useBreakpoints } from '@/features/use-breakpoints/meta'
import { meta as useClickOutside } from '@/features/use-click-outside/meta'
import { meta as useCopyToClipboard } from '@/features/use-copy-to-clipboard/meta'
import { meta as useDebounceCallback } from '@/features/use-debounce-callback/meta'
import { meta as useDebounceValue } from '@/features/use-debounce-value/meta'
import { meta as useDocumentVisibility } from '@/features/use-document-visibility/meta'
import { meta as useEventListener } from '@/features/use-event-listener/meta'
import { meta as useFullscreen } from '@/features/use-fullscreen/meta'
import { meta as useGeolocation } from '@/features/use-geolocation/meta'
import { meta as useHash } from '@/features/use-hash/meta'
import { meta as useIdle } from '@/features/use-idle/meta'
import { meta as useIntersectionObserver } from '@/features/use-intersection-observer/meta'
import { meta as useInterval } from '@/features/use-interval/meta'
import { meta as useLocalStorage } from '@/features/use-local-storage/meta'
import { meta as useMediaQuery } from '@/features/use-media-query/meta'
import { meta as useOnline } from '@/features/use-online/meta'
import { meta as usePrevious } from '@/features/use-previous/meta'
import { meta as useResizeObserver } from '@/features/use-resize-observer/meta'
import { meta as useSessionStorage } from '@/features/use-session-storage/meta'
import { meta as useThrottleCallback } from '@/features/use-throttle-callback/meta'
import { meta as useThrottleValue } from '@/features/use-throttle-value/meta'
import { meta as useTimeout } from '@/features/use-timeout/meta'
import { meta as useToggle } from '@/features/use-toggle/meta'
import { meta as useWebSocket } from '@/features/use-web-socket/meta'
import { meta as useWindowScroll } from '@/features/use-window-scroll/meta'
import { meta as useWindowSize } from '@/features/use-window-size/meta'
import type { Locale } from '@/lib/i18n/config'
import { englishTexts } from '@/registry/english'
import type { HookCategory, HookGroup, HookMeta, HookText } from '@/registry/types'

export type {
  HookCategory,
  HookGroup,
  HookMeta,
  HookNote,
  HookParam,
  HookReturn,
  HookText,
  HookTypeAlias,
  HookTypeField,
} from './types'

// Pure data: safe to import from server and client components. The source code
// (read from disk at build time) and the live demos live in separate modules.
export const hooks: HookMeta[] = [
  useOnline,
  useDocumentVisibility,
  useHash,
  useFullscreen,
  useGeolocation,
  useCopyToClipboard,
  useWebSocket,
  useMediaQuery,
  useBreakpoints,
  useWindowSize,
  useWindowScroll,
  useResizeObserver,
  useIntersectionObserver,
  useLocalStorage,
  useSessionStorage,
  useToggle,
  usePrevious,
  useDebounceValue,
  useDebounceCallback,
  useThrottleValue,
  useThrottleCallback,
  useInterval,
  useTimeout,
  useEventListener,
  useClickOutside,
  useIdle,
]

const translate = (hook: HookMeta, text: HookText): HookMeta => ({
  ...hook,
  summary: text.summary,
  description: text.description,
  usage: text.usage ?? hook.usage,
  notes: text.notes,
  returns: { ...hook.returns, description: text.returns },
  parameters: hook.parameters?.map((param) => ({
    ...param,
    description: text.parameters?.[param.name] ?? param.description,
  })),
  typeAliases: hook.typeAliases?.map((alias) => ({
    ...alias,
    description: text.typeAliases?.[alias.name]?.description ?? alias.description,
    fields: alias.fields.map((field) => ({
      ...field,
      description: text.typeAliases?.[alias.name]?.fields[field.name] ?? field.description,
    })),
  })),
})

const hooksByLocale: Record<Locale, HookMeta[]> = {
  pt: hooks,
  en: hooks.map((hook) => translate(hook, englishTexts[hook.id])),
}

export const getHook = (id: string, locale: Locale) =>
  hooksByLocale[locale].find((hook) => hook.id === id)

/** Sibling hooks this one imports, transitively. They must be copied alongside it. */
export function getHookDependencies(id: string, locale: Locale): HookMeta[] {
  const result: HookMeta[] = []
  const seen = new Set<string>([id])

  const visit = (hookId: string) => {
    for (const dep of getHook(hookId, locale)?.dependencies ?? []) {
      if (seen.has(dep)) continue
      seen.add(dep)

      const depHook = getHook(dep, locale)
      if (!depHook) continue

      visit(dep)
      result.push(depHook)
    }
  }

  visit(id)
  return result
}

/** Previous/next hooks in sidebar order, for the page footer navigation. */
export function getHookNeighbors(id: string, locale: Locale): { prev?: HookMeta; next?: HookMeta } {
  const ordered = getHookGroups(locale).flatMap((group) => group.hooks)
  const index = ordered.findIndex((hook) => hook.id === id)

  if (index === -1) return {}

  return { prev: ordered[index - 1], next: ordered[index + 1] }
}

const GROUPS: { category: HookCategory; label: string; description: Record<Locale, string> }[] = [
  {
    category: 'browser',
    label: 'Browser',
    description: {
      pt: 'Conectividade, visibilidade da aba, URL, tela cheia, localização e rede.',
      en: 'Connectivity, tab visibility, URL, full screen, location and network.',
    },
  },
  {
    category: 'layout',
    label: 'Layout & Viewport',
    description: {
      pt: 'Media queries, breakpoints, dimensões e visibilidade de elementos.',
      en: 'Media queries, breakpoints, sizes and element visibility.',
    },
  },
  {
    category: 'storage',
    label: 'Storage',
    description: {
      pt: 'Persistência no navegador, sincronizada com a UI.',
      en: 'Persistence in the browser, in sync with the UI.',
    },
  },
  {
    category: 'state',
    label: 'State',
    description: { pt: 'Helpers de estado local.', en: 'Helpers for local state.' },
  },
  {
    category: 'timing',
    label: 'Timing',
    description: {
      pt: 'Debounce, throttle e timers cientes do ciclo de vida.',
      en: 'Debounce, throttle and timers that follow the component lifecycle.',
    },
  },
  {
    category: 'events',
    label: 'Events',
    description: {
      pt: 'Listeners de DOM, clique fora e inatividade do usuário.',
      en: 'DOM listeners, clicks outside and user inactivity.',
    },
  },
]

export const getHookGroups = (locale: Locale): HookGroup[] =>
  GROUPS.map(({ category, label, description }) => ({
    category,
    label,
    description: description[locale],
    hooks: hooksByLocale[locale].filter((hook) => hook.category === category),
  })).filter((group) => group.hooks.length > 0)
