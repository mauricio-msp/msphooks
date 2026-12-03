import { useMediaQuery } from '@/features/use-media-query'

const MOBILE_BREAKPOINT = 768

// Thin wrapper over our own useMediaQuery, no duplicated matchMedia/effect
// plumbing, and uSES-backed so there's no initial `undefined` flash.
export function useIsMobile(): boolean {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
}
