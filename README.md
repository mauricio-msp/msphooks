<div align="center">

<a href="https://msphooks.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg" />
    <img src=".github/assets/logo-light.svg" alt="@msp/hooks" width="380" />
  </picture>
</a>

**Hooks React em TypeScript para copiar e colar. Sem pacote: o arquivo é seu.**

[Site](https://msphooks.vercel.app) | [Conceitos](https://msphooks.vercel.app/concepts/) | [Hooks](https://msphooks.vercel.app/#hooks) | [English](https://msphooks.vercel.app/en/)

[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-1853c6.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-0277c8.svg)](https://react.dev)
[![Stars](https://img.shields.io/github/stars/mauricio-msp/msphooks?color=0a8fcc)](https://github.com/mauricio-msp/msphooks/stargazers)

<a href="https://msphooks.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/home-dark.webp" />
    <img src=".github/assets/home-light.webp" alt="Página inicial do @msp/hooks, com a lista de hooks na barra lateral" width="880" />
  </picture>
</a>

</div>

## Como usar

1. Abra um hook no [site](https://msphooks.vercel.app) e veja a demo.
2. Copie o código para `src/hooks/`. Quando um hook usa outro, a página mostra os dois arquivos.
3. Importe e use.

```tsx
import { useOnline } from '@/hooks/use-online'

export function Status() {
  const isOnline = useOnline()

  return <p>{isOnline ? 'Conectado' : 'Sem conexão'}</p>
}
```

Precisa de React 19 ou mais recente. Os imports usam o alias `@/` apontando para `src/`.

## O que você recebe

- **Sem pacote.** Nada para instalar nem atualizar. O arquivo entra no seu repositório.
- **Feitos sobre `useSyncExternalStore`.** Sem tearing e com um valor definido para o servidor.
- **Prontos para SSR.** Cada hook passa por renderização no servidor e hidratação de verdade.
- **Testados.** Todos têm testes com Vitest, incluindo os casos de borda.
- **Documentados.** Demo ao vivo, API e o motivo de cada decisão.

## Hooks (26)

| Grupo             | Hooks                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Browser           | `useOnline`, `useDocumentVisibility`, `useHash`, `useFullscreen`, `useGeolocation`, `useCopyToClipboard`, `useWebSocket` |
| Layout & Viewport | `useMediaQuery`, `useBreakpoints`, `useWindowSize`, `useWindowScroll`, `useResizeObserver`, `useIntersectionObserver`    |
| Storage           | `useLocalStorage`, `useSessionStorage`                                                                                   |
| State             | `useToggle`, `usePrevious`                                                                                               |
| Timing            | `useDebounceValue`, `useDebounceCallback`, `useThrottleValue`, `useThrottleCallback`, `useInterval`, `useTimeout`        |
| Events            | `useEventListener`, `useClickOutside`, `useIdle`                                                                         |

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

## Repositório

Cada hook é uma pasta autocontida: implementação, teste, demo e metadados juntos.

```
src/
  app/
    (pt)/                   # páginas em português (/, /concepts, /hooks/[hookId])
    en/                     # as mesmas páginas em inglês, em /en
  features/<use-x>/
    index.ts                # o hook (é o arquivo que o usuário copia)
    <use-x>.test.ts         # testes
    demo.tsx                # demo ao vivo ('use client')
    meta.ts                 # dados e textos da documentação em português
    meta.en.ts              # os mesmos textos em inglês
  registry/
    index.ts                # agrega os meta.ts em grupos
    demos.ts                # id -> componente de demo
    source.ts               # lê index.ts do disco no build
  components/               # layout da doc e shadcn/ui
  lib/i18n/                 # idiomas, endereços e textos da interface
  lib/highlight.ts          # Shiki no servidor, cores via CSS variables
```

O código mostrado em cada página é lido do próprio `index.ts` durante o build,
então a documentação nunca diverge da implementação. Imports entre hooks
(`@/features/...`) aparecem como `@/hooks/...`, que é onde o arquivo vai parar no
projeto de quem copia.

O português é o idioma padrão e não tem prefixo no endereço. Para um hook novo,
escreva `meta.ts` e `meta.en.ts`: um teste avisa quando falta algum texto em inglês.

## Desenvolvimento

Você precisa de Node e pnpm.

```bash
pnpm install
pnpm dev
```

| Comando          | O que faz                        |
| ---------------- | -------------------------------- |
| `pnpm dev`       | Servidor de desenvolvimento      |
| `pnpm build`     | Gera o site estático em `out/`   |
| `pnpm start`     | Serve `out/` em `localhost:3000` |
| `pnpm test`      | Testes com Vitest                |
| `pnpm typecheck` | Verifica os tipos                |
| `pnpm lint`      | Verifica o código com oxlint     |
| `pnpm format`    | Formata o código com oxfmt       |

Feito com React 19, Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4, shadcn/ui e Shiki.

## Licença

MIT © 2026 [Maurício Porfírio](https://github.com/mauricio-msp)
