import { useCallback, useSyncExternalStore } from 'react'

export interface GeolocationState {
  /** False when the browser has no Geolocation API. */
  supported: boolean
  /** True until the first position (or error) arrives. */
  loading: boolean
  latitude: number | null
  longitude: number | null
  accuracy: number | null
  timestamp: number | null
  error: GeolocationPositionError | null
}

export interface UseGeolocationOptions {
  /** Ask for GPS-level precision (slower, more battery). Default `false`. */
  enableHighAccuracy?: boolean
  /** Max age in ms of a cached position the browser may return. Default `0`. */
  maximumAge?: number
  /** Max time in ms to wait for a position. Default `Infinity`. */
  timeout?: number
}

const LOADING: GeolocationState = {
  supported: true,
  loading: true,
  latitude: null,
  longitude: null,
  accuracy: null,
  timestamp: null,
  error: null,
}

const UNSUPPORTED: GeolocationState = { ...LOADING, supported: false, loading: false }

// watchPosition only delivers values through callbacks, so the hook keeps a
// small store that caches the latest state object and returns the SAME
// reference until it changes (a fresh object per getSnapshot would loop).
// One store per distinct set of options; consumers with equal options share a
// single watch, started on the first subscriber and cleared on the last.
interface Store {
  state: GeolocationState
  /** The watch and the Geolocation object that owns it, cleared together. */
  watch: { id: number; geolocation: Geolocation } | null
  listeners: Set<() => void>
}

const stores = new Map<string, Store>()

function getStore(key: string): Store {
  let store = stores.get(key)

  if (!store) {
    store = { state: LOADING, watch: null, listeners: new Set() }
    stores.set(key, store)
  }

  return store
}

function subscribe(key: string, options: PositionOptions, onChange: () => void): () => void {
  const store = getStore(key)

  const set = (patch: Partial<GeolocationState>) => {
    store.state = { ...store.state, ...patch }
    for (const listener of store.listeners) listener()
  }

  if (store.listeners.size === 0) {
    if (!('geolocation' in navigator)) {
      store.state = UNSUPPORTED
    } else {
      const { geolocation } = navigator
      const id = geolocation.watchPosition(
        (position) =>
          set({
            loading: false,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
            error: null,
          }),
        (error) => set({ loading: false, error }),
        options,
      )
      store.watch = { id, geolocation }
    }
  }

  store.listeners.add(onChange)

  return () => {
    store.listeners.delete(onChange)

    if (store.listeners.size === 0 && store.watch) {
      store.watch.geolocation.clearWatch(store.watch.id)
      store.watch = null
    }
  }
}

const getServerSnapshot = () => LOADING

export function useGeolocation(options: UseGeolocationOptions = {}): GeolocationState {
  const { enableHighAccuracy = false, maximumAge = 0, timeout = Number.POSITIVE_INFINITY } = options
  const key = `${enableHighAccuracy}|${maximumAge}|${timeout}`

  // Memoized by the option values: an inline options object must not
  // re-subscribe (and restart the watch) on every render.
  const subscribeFn = useCallback(
    (onChange: () => void) => subscribe(key, { enableHighAccuracy, maximumAge, timeout }, onChange),
    [key, enableHighAccuracy, maximumAge, timeout],
  )

  const getSnapshot = useCallback(() => getStore(key).state, [key])

  return useSyncExternalStore(subscribeFn, getSnapshot, getServerSnapshot)
}
