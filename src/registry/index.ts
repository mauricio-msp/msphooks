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
import type { HookCategory, HookGroup, HookMeta } from './types'

export type {
  HookCategory,
  HookGroup,
  HookMeta,
  HookNote,
  HookParam,
  HookReturn,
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

export const hooksById = new Map(hooks.map((hook) => [hook.id, hook]))

export function getHook(id: string): HookMeta | undefined {
  return hooksById.get(id)
}

/** Sibling hooks this one imports, transitively. They must be copied alongside it. */
export function getHookDependencies(id: string): HookMeta[] {
  const result: HookMeta[] = []
  const seen = new Set<string>([id])

  const visit = (hookId: string) => {
    for (const dep of hooksById.get(hookId)?.dependencies ?? []) {
      if (seen.has(dep)) continue
      seen.add(dep)

      const depHook = hooksById.get(dep)
      if (!depHook) continue

      visit(dep)
      result.push(depHook)
    }
  }

  visit(id)
  return result
}

/** Previous/next hooks in sidebar order, for the page footer navigation. */
export function getHookNeighbors(id: string): { prev?: HookMeta; next?: HookMeta } {
  const ordered = hookGroups.flatMap((group) => group.hooks)
  const index = ordered.findIndex((hook) => hook.id === id)

  if (index === -1) return {}

  return { prev: ordered[index - 1], next: ordered[index + 1] }
}

const GROUP_ORDER: { category: HookCategory; label: string; description: string }[] = [
  {
    category: 'browser',
    label: 'Browser',
    description: 'Conectividade, visibilidade da aba, URL, tela cheia, localização e rede.',
  },
  {
    category: 'layout',
    label: 'Layout & Viewport',
    description: 'Media queries, breakpoints, dimensões e visibilidade de elementos.',
  },
  {
    category: 'storage',
    label: 'Storage',
    description: 'Persistência no navegador, sincronizada com a UI.',
  },
  { category: 'state', label: 'State', description: 'Helpers de estado local.' },
  {
    category: 'timing',
    label: 'Timing',
    description: 'Debounce, throttle e timers cientes do ciclo de vida.',
  },
  {
    category: 'events',
    label: 'Events',
    description: 'Listeners de DOM, clique fora e inatividade do usuário.',
  },
]

export const hookGroups: HookGroup[] = GROUP_ORDER.map((group) => ({
  ...group,
  hooks: hooks.filter((hook) => hook.category === group.category),
})).filter((group) => group.hooks.length > 0)
