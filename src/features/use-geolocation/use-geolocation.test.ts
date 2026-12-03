import { renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useGeolocation } from './index'

function stubGeolocation(
  watchPosition: (success: PositionCallback, error: PositionErrorCallback) => number,
) {
  vi.stubGlobal('navigator', {
    ...navigator,
    geolocation: { watchPosition, clearWatch: vi.fn() },
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useGeolocation', () => {
  it('reports unsupported when the API is missing', () => {
    const { geolocation: _omit, ...rest } = navigator as Navigator & { geolocation?: unknown }
    vi.stubGlobal('navigator', rest)
    const { result } = renderHook(() => useGeolocation({ maximumAge: 1 }))
    expect(result.current.supported).toBe(false)
    expect(result.current.loading).toBe(false)
  })

  it('reports coordinates after a successful watch', () => {
    stubGeolocation((success) => {
      success({
        coords: { latitude: 10, longitude: 20, accuracy: 5 },
        timestamp: 123,
      } as GeolocationPosition)
      return 1
    })

    const { result } = renderHook(() => useGeolocation())
    expect(result.current.loading).toBe(false)
    expect(result.current.latitude).toBe(10)
    expect(result.current.longitude).toBe(20)
    expect(result.current.error).toBeNull()
  })

  it('reports an error from the watch', () => {
    stubGeolocation((_success, error) => {
      error({ code: 1, message: 'denied' } as GeolocationPositionError)
      return 1
    })

    const { result } = renderHook(() => useGeolocation())
    expect(result.current.loading).toBe(false)
    expect(result.current.error?.message).toBe('denied')
  })

  it('returns a referentially stable snapshot across re-renders', () => {
    stubGeolocation((success) => {
      success({
        coords: { latitude: 1, longitude: 2, accuracy: 1 },
        timestamp: 1,
      } as GeolocationPosition)
      return 1
    })

    const { result, rerender } = renderHook(() => useGeolocation())
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })
})
