import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-copy-to-clipboard',
  name: 'useCopyToClipboard',
  category: 'browser',
  summary: 'Copia texto para a área de transferência e guarda o último valor copiado.',
  signature: 'function useCopyToClipboard(): [string | null, CopyFn]',
  usage: `import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

function CopyButton({ text }: { text: string }) {
  const [copied, copy] = useCopyToClipboard()
  return <button onClick={() => copy(text)}>{copied === text ? "Copiado!" : "Copiar"}</button>
}`,
  dependencies: [],
  description: [
    'useCopyToClipboard devolve o último texto copiado com sucesso e uma função `copy` que escreve na área de transferência via `navigator.clipboard`. A `copy` é assíncrona e resolve para `true` no sucesso ou `false` quando a Clipboard API não está disponível (contexto inseguro, sem permissão), sem lançar erro.',
  ],
  returns: {
    type: '[string | null, CopyFn]',
    description:
      'Tupla: o último texto copiado (ou `null`) e a função `copy(text) => Promise<boolean>`.',
  },
  typeAliases: [
    {
      name: 'CopyFn',
      description: 'A função de cópia.',
      fields: [
        {
          name: '(text)',
          type: '(text: string) => Promise<boolean>',
          description: 'Copia o texto; resolve true no sucesso, false na falha.',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Falha sem lançar',
      body: 'A Clipboard API exige contexto seguro (https) e pode ser negada por permissão. Em vez de lançar, copy retorna false, o consumidor decide como reagir (ex.: fallback ou aviso).',
    },
  ],
}
