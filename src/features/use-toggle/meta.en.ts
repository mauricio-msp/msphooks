import type { HookText } from '@/registry/types'

export const text: HookText = {
  summary: 'Boolean state with a toggle that also accepts an explicit value.',
  usage: `import { useToggle } from "@/hooks/use-toggle"

function Panel() {
  const [open, toggle] = useToggle()
  return (
    <>
      <button onClick={() => toggle()}>Toggle</button>
      <button onClick={() => toggle(false)}>Close</button>
      {open && <div>Content</div>}
    </>
  )
}`,
  description: [
    'useToggle is a lean boolean `useState`: it returns the value and a function that flips the state when called without an argument, or sets it when it receives a boolean. The setter is stable (`useCallback`), so it is safe to pass as a prop.',
  ],
  parameters: { initialValue: 'Initial value of the boolean.' },
  returns: 'A tuple with the current value and the `(next?: boolean) => void` toggle.',
  typeAliases: {
    Toggle: {
      description: 'The toggle function.',
      fields: { '(next?)': 'Flips without an argument; sets the value with a boolean.' },
    },
  },
  notes: [],
}
