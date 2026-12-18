import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary:
    'Position of the device through watchPosition, with loading and error states. Shows the store pattern with a cached object snapshot.',
  usage: `import { useGeolocation } from "@/hooks/use-geolocation"

function Where() {
  const { supported, loading, latitude, longitude, error } = useGeolocation({
    enableHighAccuracy: true,
  })

  if (!supported) return <p>Your browser has no geolocation.</p>
  if (error) return <p>{error.message}</p>
  if (loading) return <p>Locating…</p>
  return <p>{latitude}, {longitude}</p>
}`,
  description: [
    'useGeolocation follows the position of the device through `navigator.geolocation.watchPosition`, and exposes a rich state with loading, coordinates and error. Unlike booleans such as `useOnline`, there is no primitive to read here, only success and error callbacks.',
    'The implementation builds a small external store: a single `watch`, counted by reference, updates a cached object that `getSnapshot` always returns by the SAME reference until it changes. That is the right `useSyncExternalStore` pattern for push sources with compound state.',
  ],
  parameters: { options: 'Passed on to `watchPosition`. Can be an inline object.' },
  returns:
    'An object with `loading`, coordinates, `timestamp` and `error`. Keeps the same reference between renders until the position changes.',
  typeAliases: {
    UseGeolocationOptions: {
      description: 'The options of `watchPosition`.',
      fields: {
        enableHighAccuracy: 'Asks for GPS accuracy (slower, uses more battery).',
        maximumAge: 'Maximum age, in ms, of a cached position.',
        timeout: 'Maximum time, in ms, to get the position.',
      },
    },
    GeolocationState: {
      description: 'State returned by the hook.',
      fields: {
        supported: '`false` when the browser has no Geolocation API.',
        loading: '`true` until the first position (or error) arrives.',
        latitude: 'Latitude in degrees.',
        longitude: 'Longitude in degrees.',
        accuracy: 'Horizontal accuracy in meters.',
        timestamp: 'When the position was measured (epoch ms).',
        error: 'Error of the API (permission denied, timeout, unavailable).',
      },
    },
  },
  notes: [
    {
      title: 'Rich state, delivered by callback',
      body: 'Unlike useOnline (a boolean), geolocation delivers an object with loading, coordinates and error. There is no primitive to read, only the success/error callbacks of watchPosition.',
    },
    {
      title: 'The snapshot is the cached object',
      body: 'Building { latitude, longitude, … } inside getSnapshot would break the comparison by reference and cause a loop. The fix: a store keeps the state in a cache and getSnapshot ALWAYS returns the same reference until setState replaces it.',
    },
    {
      title: 'One watch per set of options',
      body: 'Stores are indexed by the options. Components with the same options share a single watchPosition, started by the first subscriber and ended (clearWatch) when the last one leaves. Without the API, the hook returns supported: false instead of loading forever.',
    },
  ],
}
