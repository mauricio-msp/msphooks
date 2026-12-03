import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-intersection-observer',
  name: 'useIntersectionObserver',
  category: 'layout',
  summary:
    'Diz se um elemento está visível na viewport, via IntersectionObserver. Devolve um ref pra anexar.',
  signature:
    'function useIntersectionObserver(options?: UseIntersectionObserverOptions): UseIntersectionObserverReturn',
  usage: `import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

function LazyImage({ src }: { src: string }) {
  const { ref, isIntersecting } = useIntersectionObserver({ freezeOnceVisible: true })
  return <div ref={ref}>{isIntersecting ? <img src={src} alt="" /> : null}</div>
}`,
  dependencies: [],
  description: [
    'useIntersectionObserver informa quando um elemento entra ou sai da viewport (ou de um `root`). Devolve um **ref de callback** para anexar (`<div ref={ref} />`), o booleano `isIntersecting` e o `entry` cru. É a base de lazy-loading de imagens, scroll infinito e animações de "revelar ao rolar".',
    'A opção `freezeOnceVisible` faz o observer parar de observar assim que o elemento aparece, perfeito para carregar algo uma única vez. `threshold` aceita número ou array; usamos uma chave estável para um array inline não re-criar o observer a cada render.',
  ],
  returns: {
    type: 'UseIntersectionObserverReturn',
    description: '`{ ref, isIntersecting, entry }`, anexe `ref` ao elemento observado.',
  },
  typeAliases: [
    {
      name: 'UseIntersectionObserverOptions',
      description: 'Opções do observer.',
      fields: [
        {
          name: 'root',
          type: 'Element | Document | null',
          optional: true,
          description: 'Raiz (default: viewport).',
        },
        {
          name: 'rootMargin',
          type: 'string',
          optional: true,
          description: 'Margem da raiz (CSS).',
        },
        {
          name: 'threshold',
          type: 'number | number[]',
          optional: true,
          description: 'Fração visível para disparar.',
        },
        {
          name: 'freezeOnceVisible',
          type: 'boolean',
          optional: true,
          description: 'Para de observar após ficar visível.',
        },
      ],
    },
    {
      name: 'UseIntersectionObserverReturn',
      description: 'O retorno.',
      fields: [
        {
          name: 'ref',
          type: '(node: Element | null) => void',
          description: 'Ref de callback pra anexar.',
        },
        { name: 'isIntersecting', type: 'boolean', description: 'Se está visível.' },
        {
          name: 'entry',
          type: 'IntersectionObserverEntry',
          optional: true,
          description: 'Entry cru do observer.',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Ref de callback',
      body: 'Retornamos `ref` como função (callback ref) em vez de um RefObject: anexar `ref={ref}` registra o nó num state, então o observer re-conecta automaticamente se o elemento montar depois. Mais robusto que depender de ref.current num efeito.',
    },
    {
      title: 'freezeOnceVisible',
      body: 'Para lazy-load e reveal-on-scroll você quase sempre quer reagir só na PRIMEIRA aparição. freezeOnceVisible desconecta o observer após isIntersecting virar true, menos trabalho e sem flicker.',
    },
  ],
}
