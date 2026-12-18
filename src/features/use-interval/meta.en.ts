import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'Declarative setInterval: runs a callback every N ms, and pauses with a null delay.',
  usage: `import { useState } from "react"
import { useInterval } from "@/hooks/use-interval"

function Clock() {
  const [now, setNow] = useState(() => Date.now())
  // null pauses; a number schedules it (again)
  useInterval(() => setNow(Date.now()), 1000)
  return <time>{new Date(now).toLocaleTimeString()}</time>
}`,
  description: [
    'useInterval runs `callback` every `delayMs` milliseconds. Passing `delayMs === null` pauses it: no interval is scheduled, without unmounting the component or touching the callback.',
    'The callback goes through `useEffectEvent` (React 19.2+): it always sees the latest props and state, and an inline arrow function does not reschedule the timer. Only a change in `delayMs` recreates the interval, which avoids the classic bug of `setInterval` reading stale state.',
  ],
  parameters: {
    callback: 'Function that runs on every tick.',
    delayMs: 'Interval in milliseconds, or `null` to pause.',
  },
  returns: 'Returns nothing; the effect manages the schedule.',
  notes: [
    {
      title: 'useEffectEvent instead of a ref',
      body: 'The pattern used to be a ref with the callback, updated by an effect. useEffectEvent does the same in an official way: the function called inside the interval always reads the current values and stays out of the dependencies. The effect only depends on delayMs.',
    },
    {
      title: 'Pause without unmounting',
      body: 'To pause, pass null instead of mounting the component conditionally. The cleanup of the effect runs clearInterval, and the next number starts the tick again.',
    },
  ],
}
