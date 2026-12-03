import type { ComponentType } from 'react'
import { Demo as useBreakpoints } from '@/features/use-breakpoints/demo'
import { Demo as useClickOutside } from '@/features/use-click-outside/demo'
import { Demo as useCopyToClipboard } from '@/features/use-copy-to-clipboard/demo'
import { Demo as useDebounceCallback } from '@/features/use-debounce-callback/demo'
import { Demo as useDebounceValue } from '@/features/use-debounce-value/demo'
import { Demo as useDocumentVisibility } from '@/features/use-document-visibility/demo'
import { Demo as useEventListener } from '@/features/use-event-listener/demo'
import { Demo as useFullscreen } from '@/features/use-fullscreen/demo'
import { Demo as useGeolocation } from '@/features/use-geolocation/demo'
import { Demo as useHash } from '@/features/use-hash/demo'
import { Demo as useIdle } from '@/features/use-idle/demo'
import { Demo as useIntersectionObserver } from '@/features/use-intersection-observer/demo'
import { Demo as useInterval } from '@/features/use-interval/demo'
import { Demo as useLocalStorage } from '@/features/use-local-storage/demo'
import { Demo as useMediaQuery } from '@/features/use-media-query/demo'
import { Demo as useOnline } from '@/features/use-online/demo'
import { Demo as usePrevious } from '@/features/use-previous/demo'
import { Demo as useResizeObserver } from '@/features/use-resize-observer/demo'
import { Demo as useSessionStorage } from '@/features/use-session-storage/demo'
import { Demo as useThrottleCallback } from '@/features/use-throttle-callback/demo'
import { Demo as useThrottleValue } from '@/features/use-throttle-value/demo'
import { Demo as useTimeout } from '@/features/use-timeout/demo'
import { Demo as useToggle } from '@/features/use-toggle/demo'
import { Demo as useWebSocket } from '@/features/use-web-socket/demo'
import { Demo as useWindowScroll } from '@/features/use-window-scroll/demo'
import { Demo as useWindowSize } from '@/features/use-window-size/demo'

// Live demos by hook id. Every demo is a client component; this map is only
// imported by the (server) hook page, which renders the one it needs.
export const demos: Record<string, ComponentType> = {
  'use-breakpoints': useBreakpoints,
  'use-click-outside': useClickOutside,
  'use-copy-to-clipboard': useCopyToClipboard,
  'use-debounce-callback': useDebounceCallback,
  'use-debounce-value': useDebounceValue,
  'use-document-visibility': useDocumentVisibility,
  'use-event-listener': useEventListener,
  'use-fullscreen': useFullscreen,
  'use-geolocation': useGeolocation,
  'use-hash': useHash,
  'use-idle': useIdle,
  'use-intersection-observer': useIntersectionObserver,
  'use-interval': useInterval,
  'use-local-storage': useLocalStorage,
  'use-media-query': useMediaQuery,
  'use-online': useOnline,
  'use-previous': usePrevious,
  'use-resize-observer': useResizeObserver,
  'use-session-storage': useSessionStorage,
  'use-throttle-callback': useThrottleCallback,
  'use-throttle-value': useThrottleValue,
  'use-timeout': useTimeout,
  'use-toggle': useToggle,
  'use-web-socket': useWebSocket,
  'use-window-scroll': useWindowScroll,
  'use-window-size': useWindowSize,
}
