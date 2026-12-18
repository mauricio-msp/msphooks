import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'True after N ms without user activity; back to false on any activity.',
  usage: `import { useIdle } from "@/hooks/use-idle"

function Session() {
  const idle = useIdle(60_000)
  // such as: pause polling, dim the UI, sign out
  return idle ? <AwayOverlay /> : <App />
}`,
  description: [
    'useIdle returns `true` when the user spends `timeoutMs` milliseconds without interacting, and goes back to `false` on the next activity. Use it to pause expensive work, dim the interface or end idle sessions.',
    'It listens to a set of activity events on the window (`mousemove`, `mousedown`, `keydown`, `touchstart`, `scroll`, `wheel` by default). Each event restarts a timer; if it runs out, the state becomes idle. The listeners are passive and live in an effect, so it is SSR-safe: the server (and the first render) only returns `initialState`.',
  ],
  parameters: {
    timeoutMs: 'Time without activity until it becomes idle, in milliseconds.',
    options: 'Activity events and initial state.',
  },
  returns: '`true` while the user is inactive; `false` right after any activity.',
  typeAliases: {
    UseIdleOptions: {
      description: 'Settings for the inactivity detection.',
      fields: {
        events: 'Events that restart the timer.',
        initialState: 'State before the first timer runs out.',
      },
    },
  },
  notes: [
    {
      title: 'Cheap timer restart',
      body: 'Each activity event runs clearTimeout/setTimeout, a cheap operation even on mousemove. The set of events enters the effect through a stable key (events.join(",")), so an inline list does not bind the listeners again on every render.',
    },
    {
      title: 'Counts from mount',
      body: 'The timer starts on mount: without any activity, the state becomes idle after timeoutMs. It does not wait for the first event to start counting.',
    },
  ],
}
