# msp-hooks

Hooks React em TypeScript para copiar e colar, com documentação navegável e demo
ao vivo de cada um. Não há pacote nem CLI: você copia o arquivo e ele passa a ser
seu.

## A tese

Hooks que leem do navegador (conectividade, media queries, tamanho da janela,
storage) costumam ser escritos com `useState` + `useEffect`. Isso sofre de
tearing, quebra em SSR e reimplementa à mão um contrato que o React já oferece.
Aqui toda fonte externa passa por `useSyncExternalStore`:

1. **Leitura direta ou store com cache.** Se a API tem getter síncrono
   (`navigator.onLine`, `matchMedia().matches`), o snapshot lê direto dele. Se o
   valor só chega por callback (`watchPosition`, `WebSocket`), o hook guarda o
   último valor num store e devolve a mesma referência até ele mudar.
2. **Snapshot primitivo ou referência estável.** Um objeto novo a cada
   `getSnapshot` causa loop infinito de render.
3. **`subscribe` com identidade estável.** Quando depende de argumento, é
   memorizado por ele.
4. **Sempre `getServerSnapshot`,** com um valor honesto por hook. Detecção de
   suporte também passa pelo store, para o servidor e a hidratação concordarem.
5. **Eventos não são estado.** Mensagens de WebSocket chegam por callback
   (`onMessage`), não só por `lastMessage`.

## Hooks (26)

| Grupo             | Hooks                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Browser           | `useOnline`, `useDocumentVisibility`, `useHash`, `useFullscreen`, `useGeolocation`, `useCopyToClipboard`, `useWebSocket` |
| Layout & Viewport | `useMediaQuery`, `useBreakpoints`, `useWindowSize`, `useWindowScroll`, `useResizeObserver`, `useIntersectionObserver`    |
| Storage           | `useLocalStorage`, `useSessionStorage`                                                                                   |
| State             | `useToggle`, `usePrevious`                                                                                               |
| Timing            | `useDebounceValue`, `useDebounceCallback`, `useThrottleValue`, `useThrottleCallback`, `useInterval`, `useTimeout`        |
| Events            | `useEventListener`, `useClickOutside`, `useIdle`                                                                         |

## Stack

React 19 · Next.js 16 (App Router, `output: 'export'`) · TypeScript strict ·
Tailwind CSS v4 · shadcn/ui · Shiki (no build) · Vitest · oxlint · oxfmt · pnpm.

## Scripts

```sh
pnpm dev           # servidor de desenvolvimento
pnpm build         # gera o site estático em out/
pnpm start         # serve out/ em localhost:3000
pnpm test          # vitest
pnpm typecheck     # tsc --noEmit
pnpm lint          # oxlint
pnpm format        # oxfmt
```

## Arquitetura

Cada hook é uma pasta autocontida: implementação, teste, demo e metadados juntos.

```
src/
  app/                      # rotas do Next (/, /concepts, /hooks/[hookId])
  features/<use-x>/
    index.ts                # o hook (é o arquivo que o usuário copia)
    <use-x>.test.ts         # testes
    demo.tsx                # demo ao vivo ('use client')
    meta.ts                 # textos da documentação (dados puros)
  registry/
    index.ts                # agrega os meta.ts em grupos
    demos.ts                # id -> componente de demo
    source.ts               # lê index.ts do disco no build
  components/               # layout da doc e shadcn/ui
  lib/highlight.ts          # Shiki no servidor, cores via CSS variables
```

O código mostrado em cada página é lido do próprio `index.ts` durante o build,
então a documentação nunca diverge da implementação. Imports entre hooks
(`@/features/...`) aparecem como `@/hooks/...`, que é onde o arquivo vai parar no
projeto de quem copia.
