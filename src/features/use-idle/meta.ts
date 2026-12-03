import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-idle',
  name: 'useIdle',
  source: 'user activity events',
  category: 'events',
  summary: 'True após N ms de inatividade do usuário; volta a false em qualquer atividade.',
  signature: 'function useIdle(timeoutMs: number, options?: UseIdleOptions): boolean',
  usage: `import { useIdle } from "@/hooks/use-idle"

function Session() {
  const idle = useIdle(60_000)
  // ex.: pausar polling, escurecer a UI, deslogar
  return idle ? <AwayOverlay /> : <App />
}`,
  dependencies: [],
  description: [
    'useIdle devolve `true` quando o usuário fica `timeoutMs` milissegundos sem interagir, e volta a `false` na próxima atividade. Serve para pausar trabalho caro, escurecer a interface ou encerrar sessões ociosas.',
    'Ouve um conjunto de eventos de atividade na janela (`mousemove`, `mousedown`, `keydown`, `touchstart`, `scroll`, `wheel` por padrão). Cada evento reinicia um timer; se ele expira, o estado vira idle. Os listeners são passivos e vivem num efeito, então é SSR-safe, o servidor (e o primeiro render) apenas retorna `initialState`.',
  ],
  parameters: [
    {
      name: 'timeoutMs',
      type: 'number',
      description: 'Tempo de inatividade até virar idle, em milissegundos.',
    },
    {
      name: 'options',
      type: 'UseIdleOptions',
      description: 'Eventos de atividade e estado inicial.',
      optional: true,
    },
  ],
  returns: {
    type: 'boolean',
    description: '`true` enquanto o usuário está inativo; `false` logo após qualquer atividade.',
  },
  typeAliases: [
    {
      name: 'UseIdleOptions',
      description: 'Configuração da detecção de inatividade.',
      fields: [
        {
          name: 'events',
          type: '(keyof WindowEventMap)[]',
          description: 'Eventos que reiniciam o timer.',
          optional: true,
          defaultValue: "['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel']",
        },
        {
          name: 'initialState',
          type: 'boolean',
          description: 'Estado antes do primeiro timer expirar.',
          optional: true,
          defaultValue: 'false',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Reinício barato do timer',
      body: 'Cada evento de atividade faz clearTimeout/setTimeout, operação barata, mesmo no mousemove. O conjunto de eventos entra no efeito por uma chave estável (events.join(",")), então uma lista inline não re-vincula os listeners a cada render.',
    },
    {
      title: 'Conta a partir do mount',
      body: 'O timer arranca já na montagem: sem nenhuma atividade, o estado vira idle após timeoutMs. Não espera o primeiro evento para começar a contar.',
    },
  ],
}
