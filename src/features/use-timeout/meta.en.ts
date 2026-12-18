import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'Declarative setTimeout: runs a callback once after N ms, and cancels with null.',
  usage: `import { useState } from "react"
import { useTimeout } from "@/hooks/use-timeout"

function Toast({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(true)
  // closes by itself after 3s; null would cancel it
  useTimeout(() => { setOpen(false); onClose() }, open ? 3000 : null)
  return open ? <div role="status">Saved!</div> : null
}`,
  description: [
    'useTimeout runs `callback` only once, `delayMs` milliseconds after the delay is set. Passing `delayMs === null` cancels it: no timeout is scheduled.',
    'As in useInterval, the callback goes through `useEffectEvent`, so an inline arrow function does not restart the timer: only a change in `delayMs` schedules it again. The cleanup of the effect cancels the pending timeout on unmount or when the delay changes.',
  ],
  parameters: {
    callback: 'Function that runs when the time is up.',
    delayMs: 'Time in milliseconds, or `null` to cancel.',
  },
  returns: 'Returns nothing; the effect manages the schedule.',
  notes: [
    {
      title: 'Same pattern as useInterval',
      body: 'Callback through useEffectEvent, delay in the dependencies. Changing the callback does not restart the timer; changing the delay schedules it again; null cancels. It avoids the stale closure of the classic setTimeout.',
    },
    {
      title: 'Start again by changing the delay',
      body: 'To restart the countdown, change the value of delayMs (for example from null to a number). The effect runs again, clears the previous timeout and schedules a new one.',
    },
  ],
}
