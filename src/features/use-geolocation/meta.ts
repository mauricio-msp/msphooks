import type { HookMeta } from '@/registry/types'

export const meta: HookMeta = {
  id: 'use-geolocation',
  name: 'useGeolocation',
  source: 'navigator.geolocation',
  category: 'browser',
  summary:
    'Posição do dispositivo via watchPosition, com estado de loading e erro. Mostra o padrão de store com snapshot de objeto cacheado.',
  signature: 'function useGeolocation(options?: UseGeolocationOptions): GeolocationState',
  usage: `import { useGeolocation } from "@/hooks/use-geolocation"

function Where() {
  const { supported, loading, latitude, longitude, error } = useGeolocation({
    enableHighAccuracy: true,
  })

  if (!supported) return <p>Seu navegador não tem geolocalização.</p>
  if (error) return <p>{error.message}</p>
  if (loading) return <p>Localizando…</p>
  return <p>{latitude}, {longitude}</p>
}`,
  dependencies: [],
  description: [
    'useGeolocation acompanha a posição do dispositivo via `navigator.geolocation.watchPosition`, expondo um estado rico com carregamento, coordenadas e erro. Diferente de booleanos como `useOnline`, aqui não há um primitivo para ler, só callbacks de sucesso e erro.',
    'A implementação monta um pequeno store externo: um único `watch`, contado por referência, atualiza um objeto em cache que o `getSnapshot` devolve sempre pela MESMA referência até mudar. Esse é o padrão correto de `useSyncExternalStore` para fontes push de estado composto.',
  ],
  parameters: [
    {
      name: 'options',
      type: 'UseGeolocationOptions',
      optional: true,
      description: 'Repassadas ao `watchPosition`. Pode ser um objeto inline.',
    },
  ],
  returns: {
    type: 'GeolocationState',
    description:
      'Objeto com `loading`, coordenadas, `timestamp` e `error`. Mantém a mesma referência entre renders até a posição mudar.',
  },
  typeAliases: [
    {
      name: 'UseGeolocationOptions',
      description: 'As opções do `watchPosition`.',
      fields: [
        {
          name: 'enableHighAccuracy',
          type: 'boolean',
          optional: true,
          defaultValue: 'false',
          description: 'Pede precisão de GPS (mais lenta, gasta mais bateria).',
        },
        {
          name: 'maximumAge',
          type: 'number',
          optional: true,
          defaultValue: '0',
          description: 'Idade máxima, em ms, de uma posição em cache.',
        },
        {
          name: 'timeout',
          type: 'number',
          optional: true,
          defaultValue: 'Infinity',
          description: 'Tempo máximo, em ms, para obter a posição.',
        },
      ],
    },
    {
      name: 'GeolocationState',
      description: 'Estado retornado pelo hook.',
      fields: [
        {
          name: 'supported',
          type: 'boolean',
          description: '`false` quando o navegador não tem a Geolocation API.',
        },
        {
          name: 'loading',
          type: 'boolean',
          description: '`true` até a primeira posição (ou erro) chegar.',
        },
        { name: 'latitude', type: 'number | null', description: 'Latitude em graus.' },
        { name: 'longitude', type: 'number | null', description: 'Longitude em graus.' },
        { name: 'accuracy', type: 'number | null', description: 'Precisão horizontal em metros.' },
        {
          name: 'timestamp',
          type: 'number | null',
          description: 'Quando a posição foi medida (epoch ms).',
        },
        {
          name: 'error',
          type: 'GeolocationPositionError | null',
          description: 'Erro da API (permissão negada, timeout, indisponível).',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Estado rico, entregue por callback',
      body: 'Diferente do useOnline (booleano), geolocation entrega um objeto com loading, coordenadas e erro. Não há primitivo para ler, só callbacks de sucesso/erro do watchPosition.',
    },
    {
      title: 'O snapshot é o objeto cacheado',
      body: 'Construir { latitude, longitude, … } dentro de getSnapshot quebraria a comparação por referência e entraria em loop. A correção: um store mantém o estado em cache e getSnapshot devolve SEMPRE a mesma referência até setState substituí-la.',
    },
    {
      title: 'Um watch por conjunto de opções',
      body: 'Os stores são indexados pelas opções. Componentes com as mesmas opções compartilham um único watchPosition, iniciado no primeiro assinante e encerrado (clearWatch) quando o último sai. Sem a API, o hook devolve supported: false em vez de ficar em loading para sempre.',
    },
  ],
}
