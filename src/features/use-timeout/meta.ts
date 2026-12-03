import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-timeout',
  name: 'useTimeout',
  category: 'timing',
  summary:
    'setTimeout declarativo: dispara um callback uma vez após N ms, com cancelamento via null.',
  signature: 'function useTimeout(callback: () => void, delayMs: number | null): void',
  usage: `import { useState } from "react"
import { useTimeout } from "@/hooks/use-timeout"

function Toast({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(true)
  // fecha sozinho após 3s; null cancelaria
  useTimeout(() => { setOpen(false); onClose() }, open ? 3000 : null)
  return open ? <div role="status">Salvo!</div> : null
}`,
  dependencies: [],
  description: [
    'useTimeout dispara `callback` uma única vez, `delayMs` milissegundos após o delay ser definido. Passar `delayMs === null` cancela, nenhum timeout é agendado.',
    'Como no useInterval, o callback passa por `useEffectEvent`, então uma arrow function inline não reinicia o timer: só uma mudança em `delayMs` reagenda. O cleanup do efeito cancela o timeout pendente no unmount ou quando o delay muda.',
  ],
  parameters: [
    {
      name: 'callback',
      type: '() => void',
      description: 'Função executada quando o tempo expira.',
    },
    {
      name: 'delayMs',
      type: 'number | null',
      description: 'Tempo em milissegundos, ou `null` para cancelar.',
    },
  ],
  returns: {
    type: 'void',
    description: 'Não retorna nada; o agendamento é gerido pelo efeito.',
  },
  notes: [
    {
      title: 'Mesmo padrão do useInterval',
      body: 'Callback via useEffectEvent, delay na dependência. Trocar o callback não reinicia o timer; mudar o delay reagenda; null cancela. Evita o closure obsoleto do setTimeout clássico.',
    },
    {
      title: 'Rearmar com mudança de delay',
      body: 'Para reiniciar a contagem, mude o valor de delayMs (por exemplo de null para um número). O efeito reexecuta, faz clearTimeout do anterior e agenda um novo.',
    },
  ],
}
