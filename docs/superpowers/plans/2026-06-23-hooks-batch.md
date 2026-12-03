# Batch de hooks + reorg — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Adicionar 10 hooks (4 sobre `useSyncExternalStore`, 6 simples), 3 categorias novas, melhorar o demo do `useDocumentVisibility`, trocar o scroll da sidebar pelo do shadcn e tornar a seção "Por que assim" condicional.

**Architecture:** Cada hook vive em `src/features/<id>/` com `index.ts` (implementação, lida como `?raw`), `meta.ts` (metadados de doc), `demo.tsx` (demo ao vivo) e `<id>.test.ts` (vitest). O registry auto-descobre pastas em `src/features/`; `src/registry/index.ts` importa cada `meta` e agrupa por `category`.

**Tech Stack:** React 19, TanStack Router, Tailwind v4, shadcn/ui, Vite 8, Biome, Vitest, Testing Library.

## Global Constraints

- **Repo NÃO é git** → sem commits. Cada task fecha com verificação (`tsc -b` + `biome check` nos arquivos tocados; tasks de hook também rodam o teste do hook).
- **Padrão canônico:** seguir EXATAMENTE a estrutura dos hooks existentes. Referências: `src/features/use-online/` (push simples), `src/features/use-window-size/` (pull, objeto via `useMemo` de primitivos), `src/features/use-local-storage/` (params + typeAliases + notes).
- **Regra do snapshot:** nunca retornar objeto novo de `getSnapshot` — um `useSyncExternalStore` por valor PRIMITIVO, monta o objeto no `useMemo`.
- **`getServerSnapshot` sempre** nos hooks de fonte externa, com default honesto.
- **kind/source só em fonte externa.** Hooks simples (state/utilities) NÃO têm `kind` nem `source` → sem KindBadge.
- **Conteúdo em português** com acentuação correta. Comentários de código podem ficar em inglês (segue o padrão dos hooks atuais).
- **Cores semânticas**, `gap-*` em layout novo, `size-*` quando largura=altura.
- `tsc -b` e `biome check src` limpos ao fim de cada task. Use `biome check --write <arquivos>` para formatação.

## Categorias (atribuição)

| id        | label             | description                                  | hooks novos                                          |
| --------- | ----------------- | -------------------------------------------- | ---------------------------------------------------- |
| network   | Network           | (existente)                                  | useNetworkState                                      |
| layout    | Layout & Viewport | (existente)                                  | useWindowScroll                                      |
| browser   | Browser           | Ambiente do navegador: idioma e hash da URL. | usePreferredLanguage, useHash                        |
| state     | State             | Helpers de estado local.                     | useToggle, useCounter, usePrevious, useDebounceValue |
| utilities | Utilities         | Utilitários de DOM e área de transferência.  | useCopyToClipboard, useClickOutside                  |

---

### Task 1: Categorias novas (types + GROUP_ORDER)

**Files:**

- Modify: `src/registry/types.ts`
- Modify: `src/registry/index.ts`

**Interfaces:**

- Produces: `HookCategory` passa a incluir `'browser' | 'state' | 'utilities'`; `GROUP_ORDER` ganha as 3 entradas (na ordem: ...lifecycle, browser, state, utilities).

- [ ] **Step 1: Ampliar o union `HookCategory`**

Em `src/registry/types.ts`, trocar:

```ts
export type HookCategory = 'network' | 'sensors' | 'layout' | 'storage' | 'lifecycle'
```

por:

```ts
export type HookCategory =
  | 'network'
  | 'sensors'
  | 'layout'
  | 'storage'
  | 'lifecycle'
  | 'browser'
  | 'state'
  | 'utilities'
```

- [ ] **Step 2: Adicionar grupos ao `GROUP_ORDER`**

Em `src/registry/index.ts`, dentro do array `GROUP_ORDER`, após a entrada `lifecycle`, adicionar:

```ts
  {
    category: 'browser',
    label: 'Browser',
    description: 'Ambiente do navegador: idioma e hash da URL.',
  },
  { category: 'state', label: 'State', description: 'Helpers de estado local.' },
  {
    category: 'utilities',
    label: 'Utilities',
    description: 'Utilitários de DOM e área de transferência.',
  },
```

- [ ] **Step 3: Verificar**

Run: `pnpm exec tsc -b && pnpm exec biome check src/registry/types.ts src/registry/index.ts`
Expected: sem erros. (Grupos sem hooks são filtrados por `hookGroups`; nada quebra.)

---

### Task 2: Hook `useNetworkState` (network, push)

**Files:**

- Create: `src/features/use-network-state/index.ts`
- Create: `src/features/use-network-state/meta.ts`
- Create: `src/features/use-network-state/demo.tsx`
- Create: `src/features/use-network-state/use-network-state.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useMemo, useSyncExternalStore } from 'react'

export interface NetworkState {
  online: boolean
  downlink?: number
  effectiveType?: string
  rtt?: number
  saveData?: boolean
}

// `navigator.connection` (NetworkInformation) is a PUSH source: it fires
// `change` when the connection profile shifts; online/offline come from window
// events. Not every browser exposes `connection`, so each getter degrades to
// undefined.
type Connection = {
  downlink?: number
  effectiveType?: string
  rtt?: number
  saveData?: boolean
  addEventListener: (type: 'change', cb: () => void) => void
  removeEventListener: (type: 'change', cb: () => void) => void
}

function getConnection(): Connection | undefined {
  return (navigator as Navigator & { connection?: Connection }).connection
}

function subscribe(onStoreChange: () => void): () => void {
  const connection = getConnection()
  window.addEventListener('online', onStoreChange)
  window.addEventListener('offline', onStoreChange)
  connection?.addEventListener('change', onStoreChange)
  return () => {
    window.removeEventListener('online', onStoreChange)
    window.removeEventListener('offline', onStoreChange)
    connection?.removeEventListener('change', onStoreChange)
  }
}

// One useSyncExternalStore per PRIMITIVE: an object snapshot would build a new
// reference each call and loop forever. We assemble the object in useMemo.
const getOnline = () => navigator.onLine
const getDownlink = () => getConnection()?.downlink
const getEffectiveType = () => getConnection()?.effectiveType
const getRtt = () => getConnection()?.rtt
const getSaveData = () => getConnection()?.saveData

export function useNetworkState(): NetworkState {
  const online = useSyncExternalStore(subscribe, getOnline, () => true)
  const downlink = useSyncExternalStore(subscribe, getDownlink, () => undefined)
  const effectiveType = useSyncExternalStore(subscribe, getEffectiveType, () => undefined)
  const rtt = useSyncExternalStore(subscribe, getRtt, () => undefined)
  const saveData = useSyncExternalStore(subscribe, getSaveData, () => undefined)

  return useMemo(
    () => ({ online, downlink, effectiveType, rtt, saveData }),
    [online, downlink, effectiveType, rtt, saveData],
  )
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-network-state',
  name: 'useNetworkState',
  source: 'navigator.connection',
  kind: 'push',
  category: 'network',
  summary:
    'Estado da conexão: online, tipo efetivo, downlink e modo de economia de dados. Atualiza via eventos.',
  signature: 'function useNetworkState(): NetworkState',
  usage: `import { useNetworkState } from "@/hooks/use-network-state"

function ConnectionInfo() {
  const { online, effectiveType, downlink } = useNetworkState()

  if (!online) return <span>Offline</span>
  return <span>{effectiveType} · {downlink} Mb/s</span>
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useNetworkState expõe o perfil de conexão do navegador: se está online, o tipo efetivo (`4g`, `3g`…), o `downlink` estimado, o `rtt` e a flag `saveData`. É uma fonte push — o navegador dispara `change` em `navigator.connection` e os eventos `online`/`offline`.',
    'Como o retorno é um objeto, ele usa um `useSyncExternalStore` por valor primitivo e monta o objeto final no `useMemo` — devolver um objeto novo direto do `getSnapshot` entraria em loop. `navigator.connection` não existe em todos os navegadores, então cada getter degrada para `undefined`.',
  ],
  returns: {
    type: 'NetworkState',
    description: 'Objeto com o estado atual da conexão. Só ganha nova referência quando algo muda.',
  },
  typeAliases: [
    {
      name: 'NetworkState',
      description: 'O estado da conexão.',
      fields: [
        {
          name: 'online',
          type: 'boolean',
          description: 'Se o navegador acredita estar conectado.',
        },
        {
          name: 'downlink',
          type: 'number',
          optional: true,
          description: 'Largura de banda estimada em Mb/s.',
        },
        {
          name: 'effectiveType',
          type: 'string',
          optional: true,
          description: 'Tipo efetivo: `slow-2g`, `2g`, `3g` ou `4g`.',
        },
        {
          name: 'rtt',
          type: 'number',
          optional: true,
          description: 'Round-trip time estimado em ms.',
        },
        {
          name: 'saveData',
          type: 'boolean',
          optional: true,
          description: 'Se o usuário pediu economia de dados.',
        },
      ],
    },
  ],
  notes: [
    {
      title: 'Um store por primitivo',
      body: 'O retorno é um objeto, mas cada campo é lido por um useSyncExternalStore separado (primitivos, estáveis sob Object.is). O objeto é montado uma vez no useMemo — o mesmo padrão do useWindowSize.',
    },
    {
      title: 'Degrada sem connection',
      body: 'navigator.connection só existe em parte dos navegadores. Quando ausente, os getters retornam undefined e o hook continua entregando ao menos online/offline.',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { useNetworkState } from './index'

export function Demo() {
  const { online, effectiveType, downlink, rtt, saveData } = useNetworkState()

  return (
    <div className="space-y-3">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-sm">
        <dt className="text-muted-foreground">online</dt>
        <dd className="font-semibold">{String(online)}</dd>
        <dt className="text-muted-foreground">effectiveType</dt>
        <dd className="font-semibold">{effectiveType ?? '—'}</dd>
        <dt className="text-muted-foreground">downlink</dt>
        <dd className="font-semibold">{downlink ?? '—'}</dd>
        <dt className="text-muted-foreground">rtt</dt>
        <dd className="font-semibold">{rtt ?? '—'}</dd>
        <dt className="text-muted-foreground">saveData</dt>
        <dd className="font-semibold">{String(saveData ?? '—')}</dd>
      </dl>
      <p className="text-muted-foreground text-sm">
        Alterne online/offline nas devtools (ou troque de rede) — os valores atualizam via eventos.
        Campos vazios indicam que o navegador não expõe <code>navigator.connection</code>.
      </p>
    </div>
  )
}
```

- [ ] **Step 4: `use-network-state.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useNetworkState } from './index'

describe('useNetworkState', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('reads the initial online value', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true)
    const { result } = renderHook(() => useNetworkState())
    expect(result.current.online).toBe(true)
  })

  it('reacts to offline/online events', () => {
    const onLine = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true)
    const { result } = renderHook(() => useNetworkState())

    act(() => {
      onLine.mockReturnValue(false)
      window.dispatchEvent(new Event('offline'))
    })
    expect(result.current.online).toBe(false)
  })

  it('removes its listeners on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useNetworkState())
    unmount()
    expect(remove).toHaveBeenCalledWith('online', expect.any(Function))
    expect(remove).toHaveBeenCalledWith('offline', expect.any(Function))
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-network-state && pnpm vitest run src/features/use-network-state`
Then: `pnpm exec biome check src/features/use-network-state`
Expected: testes passam; biome limpo. (tsc completo na Task 12, após o wiring.)

---

### Task 3: Hook `usePreferredLanguage` (browser, push)

**Files:**

- Create: `src/features/use-preferred-language/index.ts`
- Create: `src/features/use-preferred-language/meta.ts`
- Create: `src/features/use-preferred-language/demo.tsx`
- Create: `src/features/use-preferred-language/use-preferred-language.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useSyncExternalStore } from 'react'

// navigator.language is a PUSH source: the browser fires `languagechange` on
// window when the user's preferred language changes. No value to poll, just an
// event — same shape as useOnline.
function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener('languagechange', onStoreChange)
  return () => window.removeEventListener('languagechange', onStoreChange)
}

function getSnapshot(): string {
  return navigator.language
}

// No navigator on the server. 'en' is a neutral default; the first client read
// corrects it during hydration.
function getServerSnapshot(): string {
  return 'en'
}

export function usePreferredLanguage(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-preferred-language',
  name: 'usePreferredLanguage',
  source: 'navigator.language',
  kind: 'push',
  category: 'browser',
  summary:
    'O idioma preferido do navegador (ex.: "pt-BR"), atualizado quando o usuário troca a preferência.',
  signature: 'function usePreferredLanguage(): string',
  usage: `import { usePreferredLanguage } from "@/hooks/use-preferred-language"

function Greeting() {
  const lang = usePreferredLanguage()
  return <span>{lang.startsWith("pt") ? "Olá" : "Hello"}</span>
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'usePreferredLanguage devolve o idioma preferido do navegador (`navigator.language`, como "pt-BR" ou "en-US"). É uma fonte push: o navegador dispara `languagechange` em `window` quando a preferência muda.',
    'A forma é idêntica à do useOnline: uma assinatura no escopo do módulo, leitura síncrona de um primitivo e um `getServerSnapshot` honesto ("en") para a renderização no servidor.',
  ],
  returns: {
    type: 'string',
    description: 'O idioma atual (BCP 47). Atualiza sozinho no evento `languagechange`.',
  },
  notes: [
    {
      title: 'subscribe estável',
      body: 'subscribe não depende de nenhum argumento, então vive no escopo do módulo. Identidade estável = uma única assinatura, sem re-bind entre renders.',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { usePreferredLanguage } from './index'

export function Demo() {
  const language = usePreferredLanguage()

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="font-mono">
        <span className="text-muted-foreground text-sm">navigator.language = </span>
        <span className="font-semibold text-2xl">"{language}"</span>
      </div>
      <p className="text-muted-foreground text-sm">
        Troque o idioma preferido nas configurações do navegador — o valor reflete a mudança via
        evento <code>languagechange</code>.
      </p>
    </div>
  )
}
```

- [ ] **Step 4: `use-preferred-language.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { usePreferredLanguage } from './index'

describe('usePreferredLanguage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('reads navigator.language', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('pt-BR')
    const { result } = renderHook(() => usePreferredLanguage())
    expect(result.current).toBe('pt-BR')
  })

  it('reacts to languagechange', () => {
    const lang = vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US')
    const { result } = renderHook(() => usePreferredLanguage())

    act(() => {
      lang.mockReturnValue('pt-BR')
      window.dispatchEvent(new Event('languagechange'))
    })
    expect(result.current).toBe('pt-BR')
  })

  it('removes its listener on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => usePreferredLanguage())
    unmount()
    expect(remove).toHaveBeenCalledWith('languagechange', expect.any(Function))
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-preferred-language && pnpm vitest run src/features/use-preferred-language`
Then: `pnpm exec biome check src/features/use-preferred-language`
Expected: testes passam; biome limpo.

---

### Task 4: Hook `useWindowScroll` (layout, pull)

**Files:**

- Create: `src/features/use-window-scroll/index.ts`
- Create: `src/features/use-window-scroll/meta.ts`
- Create: `src/features/use-window-scroll/demo.tsx`
- Create: `src/features/use-window-scroll/use-window-scroll.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useMemo, useSyncExternalStore } from 'react'

export interface ScrollPosition {
  x: number
  y: number
}

// scrollX / scrollY are a PULL source: synchronous getters that change on the
// `scroll` event. One subscription, one store per primitive (see useWindowSize).
function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener('scroll', onStoreChange, { passive: true })
  return () => window.removeEventListener('scroll', onStoreChange)
}

const getX = () => window.scrollX
const getY = () => window.scrollY
const getServer = () => 0

export function useWindowScroll(): ScrollPosition {
  const x = useSyncExternalStore(subscribe, getX, getServer)
  const y = useSyncExternalStore(subscribe, getY, getServer)
  return useMemo(() => ({ x, y }), [x, y])
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-window-scroll',
  name: 'useWindowScroll',
  source: 'window.scrollX / scrollY',
  kind: 'pull',
  category: 'layout',
  summary: 'A posição de scroll da janela ({ x, y }), atualizada no evento de scroll.',
  signature: 'function useWindowScroll(): ScrollPosition',
  usage: `import { useWindowScroll } from "@/hooks/use-window-scroll"

function BackToTop() {
  const { y } = useWindowScroll()
  if (y < 400) return null
  return <button onClick={() => window.scrollTo({ top: 0 })}>Topo</button>
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useWindowScroll devolve a posição de scroll da janela como `{ x, y }`. É uma fonte pull: `scrollX`/`scrollY` são getters síncronos que mudam no evento `scroll` (registrado como `passive` para não bloquear a rolagem).',
    'Como são dois valores, cada um é um `useSyncExternalStore` separado (primitivos) e o objeto se monta no `useMemo` — o mesmo cuidado do useWindowSize contra o loop de "objeto novo a cada getSnapshot".',
  ],
  returns: {
    type: 'ScrollPosition',
    description:
      'Objeto `{ x, y }` com a posição atual. Só muda de referência quando x ou y mudam.',
  },
  typeAliases: [
    {
      name: 'ScrollPosition',
      description: 'A posição de scroll.',
      fields: [
        { name: 'x', type: 'number', description: 'Scroll horizontal em px (`window.scrollX`).' },
        { name: 'y', type: 'number', description: 'Scroll vertical em px (`window.scrollY`).' },
      ],
    },
  ],
  notes: [
    {
      title: 'Listener passive',
      body: 'O scroll é registrado com { passive: true }: o handler nunca chama preventDefault, então o navegador rola sem esperar o JS — scroll mais suave.',
    },
    {
      title: 'Um store por eixo',
      body: 'x e y são lidos por stores separados (primitivos) e combinados no useMemo, evitando o loop de objeto novo a cada getSnapshot.',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { useWindowScroll } from './index'

export function Demo() {
  const { x, y } = useWindowScroll()

  return (
    <div className="space-y-3">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-baseline gap-x-2 font-mono"
      >
        <span className="text-muted-foreground text-sm">x</span>
        <span className="font-semibold text-2xl tabular-nums">{x}</span>
        <span className="ml-4 text-muted-foreground text-sm">y</span>
        <span className="font-semibold text-2xl tabular-nums">{y}</span>
      </div>
      <p className="text-muted-foreground text-sm">
        Role esta página — <code>y</code> acompanha a posição vertical da janela em tempo real.
      </p>
    </div>
  )
}
```

- [ ] **Step 4: `use-window-scroll.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useWindowScroll } from './index'

describe('useWindowScroll', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('reads the initial scroll position', () => {
    vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0)
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(0)
    const { result } = renderHook(() => useWindowScroll())
    expect(result.current).toEqual({ x: 0, y: 0 })
  })

  it('reacts to scroll events', () => {
    vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0)
    const scrollY = vi.spyOn(window, 'scrollY', 'get').mockReturnValue(0)
    const { result } = renderHook(() => useWindowScroll())

    act(() => {
      scrollY.mockReturnValue(120)
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current.y).toBe(120)
  })

  it('keeps a stable reference when nothing changes', () => {
    vi.spyOn(window, 'scrollX', 'get').mockReturnValue(0)
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(0)
    const { result, rerender } = renderHook(() => useWindowScroll())
    const first = result.current
    rerender()
    expect(result.current).toBe(first)
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-window-scroll && pnpm vitest run src/features/use-window-scroll`
Then: `pnpm exec biome check src/features/use-window-scroll`
Expected: testes passam; biome limpo.

---

### Task 5: Hook `useHash` (browser, push)

**Files:**

- Create: `src/features/use-hash/index.ts`
- Create: `src/features/use-hash/meta.ts`
- Create: `src/features/use-hash/demo.tsx`
- Create: `src/features/use-hash/use-hash.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useSyncExternalStore } from 'react'

// location.hash is a PUSH source: the browser fires `hashchange` on window when
// the fragment changes. Read-only here — write with `window.location.hash = …`.
function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener('hashchange', onStoreChange)
  return () => window.removeEventListener('hashchange', onStoreChange)
}

function getSnapshot(): string {
  return window.location.hash
}

function getServerSnapshot(): string {
  return ''
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-hash',
  name: 'useHash',
  source: 'window.location.hash',
  kind: 'push',
  category: 'browser',
  summary: 'O fragmento (#hash) atual da URL, atualizado no evento hashchange.',
  signature: 'function useHash(): string',
  usage: `import { useHash } from "@/hooks/use-hash"

function ActiveSection() {
  const hash = useHash()
  return <span>Seção: {hash || "#topo"}</span>
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useHash devolve o fragmento da URL (`window.location.hash`, incluindo o `#`). É uma fonte push: o navegador dispara `hashchange` em `window` quando o fragmento muda — útil para navegação por âncora ou roteamento leve baseado em hash.',
    'A leitura é somente leitura; para mudar, escreva em `window.location.hash`, o que dispara o evento e atualiza o hook. No servidor, `getServerSnapshot` devolve string vazia.',
  ],
  returns: {
    type: 'string',
    description: 'O hash atual (com `#`), ou string vazia quando não há fragmento.',
  },
  notes: [
    {
      title: 'Leitura, não escrita',
      body: 'O hook só lê o hash. Escrever em window.location.hash dispara o hashchange, que reentra pelo subscribe e atualiza o valor — mantendo uma única fonte da verdade (a URL).',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { Button } from '@/components/ui/button'
import { useHash } from './index'

export function Demo() {
  const hash = useHash()

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="font-mono">
        <span className="text-muted-foreground text-sm">location.hash = </span>
        <span className="font-semibold text-2xl">"{hash}"</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => (window.location.hash = 'section-1')}>
          #section-1
        </Button>
        <Button size="sm" onClick={() => (window.location.hash = 'section-2')}>
          #section-2
        </Button>
        <Button size="sm" variant="ghost" onClick={() => (window.location.hash = '')}>
          Limpar
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Clique nos botões — o hook reflete o <code>#hash</code> da URL via evento{' '}
        <code>hashchange</code>.
      </p>
    </div>
  )
}
```

- [ ] **Step 4: `use-hash.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useHash } from './index'

describe('useHash', () => {
  afterEach(() => {
    window.location.hash = ''
  })

  it('reads the initial hash', () => {
    window.location.hash = 'start'
    const { result } = renderHook(() => useHash())
    expect(result.current).toBe('#start')
  })

  it('reacts to hashchange', () => {
    const { result } = renderHook(() => useHash())
    act(() => {
      window.location.hash = 'next'
      // jsdom doesn't auto-fire hashchange on hash assignment; dispatch it.
      window.dispatchEvent(new Event('hashchange'))
    })
    expect(result.current).toBe('#next')
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-hash && pnpm vitest run src/features/use-hash`
Then: `pnpm exec biome check src/features/use-hash`
Expected: testes passam; biome limpo.

---

### Task 6: Hook `useToggle` (state)

**Files:**

- Create: `src/features/use-toggle/index.ts`
- Create: `src/features/use-toggle/meta.ts`
- Create: `src/features/use-toggle/demo.tsx`
- Create: `src/features/use-toggle/use-toggle.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useCallback, useState } from 'react'

export type Toggle = (next?: boolean) => void

export function useToggle(initialValue = false): [boolean, Toggle] {
  const [value, setValue] = useState(initialValue)

  // Pass a boolean to set explicitly, or nothing to flip. useCallback keeps the
  // setter referentially stable across renders.
  const toggle = useCallback<Toggle>((next) => {
    setValue((prev) => (typeof next === 'boolean' ? next : !prev))
  }, [])

  return [value, toggle]
}
```

- [ ] **Step 2: `meta.ts`** (sem `kind`/`source`; `notes: []`)

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-toggle',
  name: 'useToggle',
  category: 'state',
  summary: 'Estado booleano com um alternador que também aceita um valor explícito.',
  signature: 'function useToggle(initialValue?: boolean): [boolean, Toggle]',
  usage: `import { useToggle } from "@/hooks/use-toggle"

function Panel() {
  const [open, toggle] = useToggle()
  return (
    <>
      <button onClick={() => toggle()}>Alternar</button>
      <button onClick={() => toggle(false)}>Fechar</button>
      {open && <div>Conteúdo</div>}
    </>
  )
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useToggle é um `useState` booleano enxuto: devolve o valor e uma função que inverte o estado quando chamada sem argumento, ou define explicitamente quando recebe um booleano. O setter é estável (`useCallback`), seguro para passar como prop.',
  ],
  parameters: [
    {
      name: 'initialValue',
      type: 'boolean',
      optional: true,
      defaultValue: 'false',
      description: 'Valor inicial do booleano.',
    },
  ],
  returns: {
    type: '[boolean, Toggle]',
    description: 'Tupla com o valor atual e o alternador `(next?: boolean) => void`.',
  },
  typeAliases: [
    {
      name: 'Toggle',
      description: 'O alternador.',
      fields: [
        {
          name: '(next?)',
          type: '(next?: boolean) => void',
          description: 'Sem argumento inverte; com booleano define o valor.',
        },
      ],
    },
  ],
  notes: [],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useToggle } from './index'

export function Demo() {
  const [on, toggle] = useToggle()

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn('size-3 rounded-full', on ? 'bg-push' : 'bg-muted-foreground')}
        />
        <span className="font-mono font-semibold text-lg">{on ? 'on' : 'off'}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => toggle()}>
          Alternar
        </Button>
        <Button size="sm" variant="secondary" onClick={() => toggle(true)}>
          Ligar
        </Button>
        <Button size="sm" variant="ghost" onClick={() => toggle(false)}>
          Desligar
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: `use-toggle.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useToggle } from './index'

describe('useToggle', () => {
  it('uses the initial value', () => {
    const { result } = renderHook(() => useToggle(true))
    expect(result.current[0]).toBe(true)
  })

  it('flips when called without an argument', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => result.current[1]())
    expect(result.current[0]).toBe(true)
    act(() => result.current[1]())
    expect(result.current[0]).toBe(false)
  })

  it('sets explicitly when given a boolean', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => result.current[1](true))
    expect(result.current[0]).toBe(true)
    act(() => result.current[1](true))
    expect(result.current[0]).toBe(true)
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-toggle && pnpm vitest run src/features/use-toggle`
Then: `pnpm exec biome check src/features/use-toggle`
Expected: testes passam; biome limpo.

---

### Task 7: Hook `useCounter` (state)

**Files:**

- Create: `src/features/use-counter/index.ts`
- Create: `src/features/use-counter/meta.ts`
- Create: `src/features/use-counter/demo.tsx`
- Create: `src/features/use-counter/use-counter.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useCallback, useMemo, useState } from 'react'

export interface UseCounterReturn {
  count: number
  increment: () => void
  decrement: () => void
  set: (value: number) => void
  reset: () => void
}

export function useCounter(initialValue = 0): UseCounterReturn {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback(() => setCount((c) => c + 1), [])
  const decrement = useCallback(() => setCount((c) => c - 1), [])
  const set = useCallback((value: number) => setCount(value), [])
  const reset = useCallback(() => setCount(initialValue), [initialValue])

  return useMemo(
    () => ({ count, increment, decrement, set, reset }),
    [count, increment, decrement, set, reset],
  )
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-counter',
  name: 'useCounter',
  category: 'state',
  summary: 'Contador numérico com increment, decrement, set e reset — todos estáveis.',
  signature: 'function useCounter(initialValue?: number): UseCounterReturn',
  usage: `import { useCounter } from "@/hooks/use-counter"

function Stepper() {
  const { count, increment, decrement, reset } = useCounter(0)
  return (
    <>
      <button onClick={decrement}>-</button>
      <span>{count}</span>
      <button onClick={increment}>+</button>
      <button onClick={reset}>reset</button>
    </>
  )
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useCounter encapsula um número e as ações mais comuns sobre ele: incrementar, decrementar, definir e resetar para o valor inicial. Todas as funções são estáveis (`useCallback`) e o objeto de retorno é memoizado (`useMemo`), seguro para passar como props sem causar re-render desnecessário.',
  ],
  parameters: [
    {
      name: 'initialValue',
      type: 'number',
      optional: true,
      defaultValue: '0',
      description: 'Valor inicial do contador (também usado pelo reset).',
    },
  ],
  returns: {
    type: 'UseCounterReturn',
    description: 'Objeto com `count` e as ações `increment`, `decrement`, `set`, `reset`.',
  },
  typeAliases: [
    {
      name: 'UseCounterReturn',
      description: 'O contador e suas ações.',
      fields: [
        { name: 'count', type: 'number', description: 'Valor atual.' },
        { name: 'increment', type: '() => void', description: 'Soma 1.' },
        { name: 'decrement', type: '() => void', description: 'Subtrai 1.' },
        { name: 'set', type: '(value: number) => void', description: 'Define um valor.' },
        { name: 'reset', type: '() => void', description: 'Volta ao valor inicial.' },
      ],
    },
  ],
  notes: [],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { Button } from '@/components/ui/button'
import { useCounter } from './index'

export function Demo() {
  const { count, increment, decrement, reset } = useCounter(0)

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="font-mono">
        <span className="font-semibold text-3xl tabular-nums">{count}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={increment}>
          +1
        </Button>
        <Button size="sm" variant="secondary" onClick={decrement}>
          -1
        </Button>
        <Button size="sm" variant="ghost" onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: `use-counter.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useCounter } from './index'

describe('useCounter', () => {
  it('starts at the initial value', () => {
    const { result } = renderHook(() => useCounter(5))
    expect(result.current.count).toBe(5)
  })

  it('increments and decrements', () => {
    const { result } = renderHook(() => useCounter(0))
    act(() => result.current.increment())
    expect(result.current.count).toBe(1)
    act(() => result.current.decrement())
    expect(result.current.count).toBe(0)
  })

  it('sets and resets', () => {
    const { result } = renderHook(() => useCounter(3))
    act(() => result.current.set(10))
    expect(result.current.count).toBe(10)
    act(() => result.current.reset())
    expect(result.current.count).toBe(3)
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-counter && pnpm vitest run src/features/use-counter`
Then: `pnpm exec biome check src/features/use-counter`
Expected: testes passam; biome limpo.

---

### Task 8: Hook `usePrevious` (state)

**Files:**

- Create: `src/features/use-previous/index.ts`
- Create: `src/features/use-previous/meta.ts`
- Create: `src/features/use-previous/demo.tsx`
- Create: `src/features/use-previous/use-previous.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useEffect, useRef } from 'react'

// Returns the value from the previous render. The ref updates AFTER render (in
// an effect), so during a render it still holds the prior value — undefined on
// the first render.
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined)
  useEffect(() => {
    ref.current = value
  }, [value])
  return ref.current
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-previous',
  name: 'usePrevious',
  category: 'state',
  summary: 'O valor do render anterior — útil para comparar com o atual.',
  signature: 'function usePrevious<T>(value: T): T | undefined',
  usage: `import { usePrevious } from "@/hooks/use-previous"

function Counter({ count }: { count: number }) {
  const previous = usePrevious(count)
  return <span>{previous} → {count}</span>
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'usePrevious guarda o valor que `value` tinha no render anterior. O segredo é o timing: a ref só é atualizada dentro de um `useEffect` (depois do render), então durante o render ela ainda aponta para o valor anterior. No primeiro render não há anterior, e o retorno é `undefined`.',
  ],
  parameters: [{ name: 'value', type: 'T', description: 'O valor a ser lembrado entre renders.' }],
  returns: {
    type: 'T | undefined',
    description: 'O valor do render anterior, ou `undefined` no primeiro render.',
  },
  notes: [
    {
      title: 'Ref, não state',
      body: 'Guardar o anterior em useState dispararia um render extra a cada mudança. A ref muda silenciosamente no efeito, sem causar render — exatamente o que se quer para um valor "de leitura".',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { Button } from '@/components/ui/button'
import { useCounter } from '@/features/use-counter'
import { usePrevious } from './index'

export function Demo() {
  const { count, increment, decrement } = useCounter(0)
  const previous = usePrevious(count)

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-baseline gap-2 font-mono">
        <span className="text-muted-foreground text-sm">anterior</span>
        <span className="font-semibold text-2xl tabular-nums">{previous ?? '—'}</span>
        <span className="text-muted-foreground">→</span>
        <span className="text-muted-foreground text-sm">atual</span>
        <span className="font-semibold text-2xl tabular-nums">{count}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={increment}>
          +1
        </Button>
        <Button size="sm" variant="secondary" onClick={decrement}>
          -1
        </Button>
      </div>
    </div>
  )
}
```

Nota: este demo importa `useCounter` de `@/features/use-counter` (Task 7). O barrel `@/features/use-counter` resolve para `index.ts`. Garanta que a Task 7 já exista.

- [ ] **Step 4: `use-previous.test.ts`**

```ts
import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { usePrevious } from './index'

describe('usePrevious', () => {
  it('is undefined on the first render', () => {
    const { result } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 1 },
    })
    expect(result.current).toBeUndefined()
  })

  it('returns the value from the previous render', () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 1 },
    })
    rerender({ value: 2 })
    expect(result.current).toBe(1)
    rerender({ value: 3 })
    expect(result.current).toBe(2)
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-previous && pnpm vitest run src/features/use-previous`
Then: `pnpm exec biome check src/features/use-previous`
Expected: testes passam; biome limpo.

---

### Task 9: Hook `useDebounceValue` (state)

**Files:**

- Create: `src/features/use-debounce-value/index.ts`
- Create: `src/features/use-debounce-value/meta.ts`
- Create: `src/features/use-debounce-value/demo.tsx`
- Create: `src/features/use-debounce-value/use-debounce-value.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useEffect, useState } from 'react'

// Returns a copy of `value` that only updates after `delayMs` with no changes.
// Each change resets the timer; the cleanup cancels the pending update so rapid
// changes never emit intermediate values.
export function useDebounceValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(id)
  }, [value, delayMs])

  return debounced
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-debounce-value',
  name: 'useDebounceValue',
  category: 'state',
  summary: 'Uma versão "atrasada" de um valor, que só atualiza após um período sem mudanças.',
  signature: 'function useDebounceValue<T>(value: T, delayMs: number): T',
  usage: `import { useState } from "react"
import { useDebounceValue } from "@/hooks/use-debounce-value"

function Search() {
  const [query, setQuery] = useState("")
  const debounced = useDebounceValue(query, 300)
  // dispare a busca com 'debounced', não com 'query'
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useDebounceValue devolve uma cópia de `value` que só se atualiza depois de `delayMs` sem novas mudanças. Cada mudança reinicia o timer; o cleanup do efeito cancela o agendamento pendente, então valores intermediários (digitação rápida) nunca são emitidos.',
    'É o caso clássico de busca/auto-save: você liga o input ao estado imediato e dispara o trabalho caro com o valor debounced.',
  ],
  parameters: [
    { name: 'value', type: 'T', description: 'O valor a debouncar.' },
    { name: 'delayMs', type: 'number', description: 'Tempo de espera, em milissegundos.' },
  ],
  returns: {
    type: 'T',
    description: 'A cópia atrasada de `value`, atualizada após `delayMs` de estabilidade.',
  },
  notes: [
    {
      title: 'O cleanup é o debounce',
      body: 'A cada mudança de value o efeito reexecuta: o cleanup cancela o setTimeout anterior antes de agendar o próximo. Sem esse clearTimeout, todos os valores intermediários seriam emitidos após o delay.',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { useDebounceValue } from './index'

export function Demo() {
  const [text, setText] = useState('')
  const debounced = useDebounceValue(text, 500)

  return (
    <div className="space-y-3">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite algo rápido…"
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
        <dt className="text-muted-foreground">imediato</dt>
        <dd className="truncate">{text || '—'}</dd>
        <dt className="text-muted-foreground">debounced</dt>
        <dd className="truncate font-semibold">{debounced || '—'}</dd>
      </dl>
      <p className="text-muted-foreground text-sm">
        O valor <code>debounced</code> só acompanha 500&nbsp;ms depois que você para de digitar.
      </p>
    </div>
  )
}
```

- [ ] **Step 4: `use-debounce-value.test.ts`** (timers falsos)

```ts
import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDebounceValue } from './index'

describe('useDebounceValue', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounceValue('a', 300))
    expect(result.current).toBe('a')
  })

  it('updates only after the delay', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounceValue(value, 300), {
      initialProps: { value: 'a' },
    })
    rerender({ value: 'b' })
    expect(result.current).toBe('a')
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(result.current).toBe('b')
  })

  it('cancels intermediate values on rapid changes', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounceValue(value, 300), {
      initialProps: { value: 'a' },
    })
    rerender({ value: 'b' })
    act(() => {
      vi.advanceTimersByTime(100)
    })
    rerender({ value: 'c' })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(result.current).toBe('c')
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-debounce-value && pnpm vitest run src/features/use-debounce-value`
Then: `pnpm exec biome check src/features/use-debounce-value`
Expected: testes passam; biome limpo.

---

### Task 10: Hook `useCopyToClipboard` (utilities)

**Files:**

- Create: `src/features/use-copy-to-clipboard/index.ts`
- Create: `src/features/use-copy-to-clipboard/meta.ts`
- Create: `src/features/use-copy-to-clipboard/demo.tsx`
- Create: `src/features/use-copy-to-clipboard/use-copy-to-clipboard.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useCallback, useState } from 'react'

export type CopyFn = (text: string) => Promise<boolean>

// Returns the last successfully copied text and a copy function. The function
// resolves to `true` on success, `false` when the Clipboard API is unavailable
// or the write is rejected (no permission / insecure context).
export function useCopyToClipboard(): [string | null, CopyFn] {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = useCallback<CopyFn>(async (text) => {
    if (!navigator?.clipboard) {
      setCopied(null)
      return false
    }
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
      return true
    } catch {
      setCopied(null)
      return false
    }
  }, [])

  return [copied, copy]
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-copy-to-clipboard',
  name: 'useCopyToClipboard',
  category: 'utilities',
  summary: 'Copia texto para a área de transferência e guarda o último valor copiado.',
  signature: 'function useCopyToClipboard(): [string | null, CopyFn]',
  usage: `import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

function CopyButton({ text }: { text: string }) {
  const [copied, copy] = useCopyToClipboard()
  return <button onClick={() => copy(text)}>{copied === text ? "Copiado!" : "Copiar"}</button>
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useCopyToClipboard devolve o último texto copiado com sucesso e uma função `copy` que escreve na área de transferência via `navigator.clipboard`. A `copy` é assíncrona e resolve para `true` no sucesso ou `false` quando a Clipboard API não está disponível (contexto inseguro, sem permissão) — sem lançar erro.',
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
      body: 'A Clipboard API exige contexto seguro (https) e pode ser negada por permissão. Em vez de lançar, copy retorna false — o consumidor decide como reagir (ex.: fallback ou aviso).',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { useCopyToClipboard } from './index'

export function Demo() {
  const [text, setText] = useState('@msp/hooks')
  const [copied, copy] = useCopyToClipboard()

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input value={text} onChange={(e) => setText(e.target.value)} />
        <Button size="sm" onClick={() => copy(text)}>
          {copied === text ? 'Copiado!' : 'Copiar'}
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Último copiado: <code>{copied ?? '—'}</code>. Cole em qualquer lugar para conferir.
      </p>
    </div>
  )
}
```

- [ ] **Step 4: `use-copy-to-clipboard.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useCopyToClipboard } from './index'

describe('useCopyToClipboard', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('starts with null', () => {
    const { result } = renderHook(() => useCopyToClipboard())
    expect(result.current[0]).toBeNull()
  })

  it('writes text and stores the copied value', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    const { result } = renderHook(() => useCopyToClipboard())
    let ok = false
    await act(async () => {
      ok = await result.current[1]('hello')
    })
    expect(ok).toBe(true)
    expect(writeText).toHaveBeenCalledWith('hello')
    expect(result.current[0]).toBe('hello')

    vi.unstubAllGlobals()
  })

  it('returns false when the clipboard API is missing', async () => {
    vi.stubGlobal('navigator', {})
    const { result } = renderHook(() => useCopyToClipboard())
    let ok = true
    await act(async () => {
      ok = await result.current[1]('x')
    })
    expect(ok).toBe(false)
    expect(result.current[0]).toBeNull()
    vi.unstubAllGlobals()
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-copy-to-clipboard && pnpm vitest run src/features/use-copy-to-clipboard`
Then: `pnpm exec biome check src/features/use-copy-to-clipboard`
Expected: testes passam; biome limpo.

---

### Task 11: Hook `useClickOutside` (utilities)

**Files:**

- Create: `src/features/use-click-outside/index.ts`
- Create: `src/features/use-click-outside/meta.ts`
- Create: `src/features/use-click-outside/demo.tsx`
- Create: `src/features/use-click-outside/use-click-outside.test.ts`

- [ ] **Step 1: `index.ts`**

```ts
import { useEffect } from 'react'
import type { RefObject } from 'react'

// Calls `handler` when a pointer press lands outside the referenced element.
// Listens on `mousedown`/`touchstart` (not `click`) so it fires before focus
// shifts and isn't swallowed by elements that stop click propagation.
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: (event: MouseEvent | TouchEvent) => void,
): void {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      const el = ref.current
      if (!el || el.contains(event.target as Node)) return
      handler(event)
    }
    document.addEventListener('mousedown', listener)
    document.addEventListener('touchstart', listener)
    return () => {
      document.removeEventListener('mousedown', listener)
      document.removeEventListener('touchstart', listener)
    }
  }, [ref, handler])
}
```

- [ ] **Step 2: `meta.ts`**

```ts
import type { HookMeta } from '@/registry/types'
import { Demo } from './demo'
import code from './index.ts?raw'

export const meta: HookMeta = {
  id: 'use-click-outside',
  name: 'useClickOutside',
  category: 'utilities',
  summary: 'Dispara um callback quando o usuário clica fora de um elemento referenciado.',
  signature:
    'function useClickOutside<T extends HTMLElement>(ref: RefObject<T | null>, handler: (event: MouseEvent | TouchEvent) => void): void',
  usage: `import { useRef, useState } from "react"
import { useClickOutside } from "@/hooks/use-click-outside"

function Dropdown() {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(true)
  useClickOutside(ref, () => setOpen(false))
  return open ? <div ref={ref}>Menu</div> : null
}`,
  code,
  dependencies: [],
  Demo,
  description: [
    'useClickOutside chama o `handler` quando um clique/toque acontece fora do elemento apontado por `ref`. Ele escuta `mousedown` e `touchstart` (e não `click`) para disparar antes da mudança de foco e não ser engolido por elementos que param a propagação do clique.',
    'Padrão de fechar popovers, dropdowns e modais. Se o `handler` for inline, ele muda de identidade a cada render e o efeito re-registra os listeners — para evitar, envolva o handler em `useCallback`.',
  ],
  parameters: [
    {
      name: 'ref',
      type: 'RefObject<T | null>',
      description: 'Ref do elemento considerado "dentro".',
    },
    {
      name: 'handler',
      type: '(event: MouseEvent | TouchEvent) => void',
      description: 'Chamado quando o press ocorre fora do elemento.',
    },
  ],
  returns: {
    type: 'void',
    description: 'Não retorna nada; registra os listeners enquanto montado.',
  },
  notes: [
    {
      title: 'mousedown, não click',
      body: 'Escutar mousedown/touchstart dispara antes do foco mudar e antes de handlers de click que chamam stopPropagation — comportamento mais previsível para fechar overlays.',
    },
  ],
}
```

- [ ] **Step 3: `demo.tsx`**

```tsx
import { useRef } from 'react'
import { useToggle } from '@/features/use-toggle'
import { Button } from '@/components/ui/button'
import { useClickOutside } from './index'

export function Demo() {
  const [open, toggle] = useToggle(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => toggle(false))

  return (
    <div className="space-y-3">
      <Button size="sm" onClick={() => toggle(true)}>
        Abrir caixa
      </Button>
      {open ? (
        <div ref={ref} className="rounded-lg border bg-muted/40 p-4 text-sm">
          Clique <strong>fora</strong> desta caixa para fechá-la.
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">Caixa fechada.</p>
      )}
    </div>
  )
}
```

Nota: importa `useToggle` de `@/features/use-toggle` (Task 6). Garanta que a Task 6 já exista.

- [ ] **Step 4: `use-click-outside.test.ts`**

```ts
import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useRef } from 'react'
import { useClickOutside } from './index'

describe('useClickOutside', () => {
  it('calls the handler on an outside press', () => {
    const inside = document.createElement('div')
    document.body.appendChild(inside)
    const outside = document.createElement('div')
    document.body.appendChild(outside)

    const handler = vi.fn()
    renderHook(() => {
      const ref = useRef<HTMLDivElement>(inside)
      useClickOutside(ref, handler)
    })

    outside.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(handler).toHaveBeenCalledTimes(1)

    inside.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(handler).toHaveBeenCalledTimes(1)

    inside.remove()
    outside.remove()
  })

  it('removes its listeners on unmount', () => {
    const remove = vi.spyOn(document, 'removeEventListener')
    const { unmount } = renderHook(() => {
      const ref = useRef<HTMLDivElement>(null)
      useClickOutside(ref, () => {})
    })
    unmount()
    expect(remove).toHaveBeenCalledWith('mousedown', expect.any(Function))
    expect(remove).toHaveBeenCalledWith('touchstart', expect.any(Function))
  })
})
```

- [ ] **Step 5: Verificar**

Run: `pnpm exec biome check --write src/features/use-click-outside && pnpm vitest run src/features/use-click-outside`
Then: `pnpm exec biome check src/features/use-click-outside`
Expected: testes passam; biome limpo.

---

### Task 12: Wiring no registry

**Files:**

- Modify: `src/registry/index.ts`

**Interfaces:**

- Consumes: as 10 metas das Tasks 2–11.
- Produces: `hooks` inclui os 10 novos; sidebar e páginas passam a exibi-los.

- [ ] **Step 1: Adicionar os imports**

No topo de `src/registry/index.ts`, junto aos imports de meta existentes, adicionar (mantendo ordem alfabética como o arquivo já segue):

```ts
import { meta as useClickOutside } from '@/features/use-click-outside/meta'
import { meta as useCopyToClipboard } from '@/features/use-copy-to-clipboard/meta'
import { meta as useCounter } from '@/features/use-counter/meta'
import { meta as useDebounceValue } from '@/features/use-debounce-value/meta'
import { meta as useHash } from '@/features/use-hash/meta'
import { meta as useNetworkState } from '@/features/use-network-state/meta'
import { meta as usePreferredLanguage } from '@/features/use-preferred-language/meta'
import { meta as usePrevious } from '@/features/use-previous/meta'
import { meta as useToggle } from '@/features/use-toggle/meta'
import { meta as useWindowScroll } from '@/features/use-window-scroll/meta'
```

A ordenação exata dos imports é resolvida pelo `biome check --write` no final da task; o importante é que os 10 nomes acima estejam presentes e corretos (note `usePrevious`, todo em ASCII).

- [ ] **Step 2: Adicionar ao array `hooks`**

No array `export const hooks: HookMeta[] = [ ... ]`, após `useDocumentVisibility`, adicionar:

```ts
  useNetworkState,
  useWindowScroll,
  usePreferredLanguage,
  useHash,
  useToggle,
  useCounter,
  usePrevious,
  useDebounceValue,
  useCopyToClipboard,
  useClickOutside,
```

- [ ] **Step 3: Regenerar registry + verificar tudo**

Run: `pnpm registry`
Then: `pnpm exec tsc -b`
Then: `pnpm exec biome check src`
Expected: 18 registry items gerados; tsc limpo; biome limpo (pode restar o warning conhecido de `ui/sidebar.tsx`, exit 0).

---

### Task 13: "Por que assim" condicional + TOC dinâmico

**Files:**

- Modify: `src/components/hook-doc/hook-doc.tsx`

**Interfaces:**

- Produces: a seção `why` e seu item no TOC só aparecem quando `hook.notes.length > 0`.

- [ ] **Step 1: TOC dinâmico**

Em `src/components/hook-doc/hook-doc.tsx`, remover a const de módulo `TOC` (o array com o item `why` fixo) e, dentro do componente `HookDoc`, logo após `const { prev, next } = getHookNeighbors(hook.id)`, adicionar:

```tsx
const toc: TocItem[] = [
  { id: 'demo', label: 'Demo' },
  { id: 'installation', label: 'Instalação' },
  { id: 'usage', label: 'Uso' },
  { id: 'api', label: 'API' },
  { id: 'implementation', label: 'Implementação' },
  ...(hook.notes.length > 0 ? [{ id: 'why', label: 'Por que assim' }] : []),
]
```

E trocar `<DocLayout toc={TOC}>` por `<DocLayout toc={toc}>`.

- [ ] **Step 2: Seção condicional**

Trocar o bloco:

```tsx
;<Section id="why" title="Por que assim">
  <dl className="space-y-3">
    {hook.notes.map((note) => (
      <div key={note.title} className="rounded-lg border bg-muted/30 p-4">
        <dt className="font-medium">{note.title}</dt>
        <dd className="mt-1 text-muted-foreground text-sm leading-relaxed">
          <RichText text={note.body} />
        </dd>
      </div>
    ))}
  </dl>
</Section>
```

por:

```tsx
{
  hook.notes.length > 0 ? (
    <Section id="why" title="Por que assim">
      <dl className="space-y-3">
        {hook.notes.map((note) => (
          <div key={note.title} className="rounded-lg border bg-muted/30 p-4">
            <dt className="font-medium">{note.title}</dt>
            <dd className="mt-1 text-muted-foreground text-sm leading-relaxed">
              <RichText text={note.body} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  ) : null
}
```

- [ ] **Step 3: Verificar**

Run: `pnpm exec tsc -b && pnpm exec biome check src/components/hook-doc/hook-doc.tsx`
Expected: sem erros.

---

### Task 14: Sidebar com ScrollArea do shadcn

**Files:**

- Modify: `src/components/app-sidebar.tsx`

**Interfaces:**

- Produces: o conteúdo rolável da sidebar usa o `ScrollArea` do shadcn em vez do scroll nativo do `SidebarContent`.

- [ ] **Step 1: Envolver o conteúdo no ScrollArea**

Em `src/components/app-sidebar.tsx`:

(a) Adicionar o import:

```tsx
import { ScrollArea } from '@/components/ui/scroll-area'
```

(b) Trocar a abertura `<SidebarContent>` por uma versão que desliga o scroll nativo e usa ScrollArea, e fechar o ScrollArea antes de `</SidebarContent>`. Ou seja, trocar:

```tsx
      <SidebarContent>
        <SidebarGroup>
```

por:

```tsx
      <SidebarContent className="overflow-hidden">
        <ScrollArea className="h-full">
          <SidebarGroup>
```

e trocar:

```tsx
        </SidebarGroup>
      </SidebarContent>
```

por:

```tsx
          </SidebarGroup>
        </ScrollArea>
      </SidebarContent>
```

- [ ] **Step 2: Verificar**

Run: `pnpm exec tsc -b && pnpm exec biome check --write src/components/app-sidebar.tsx`
Then: `pnpm exec biome check src/components/app-sidebar.tsx`
Expected: sem erros.

---

### Task 15: Demo do `useDocumentVisibility` (contador de tempo em foco)

**Files:**

- Modify (rewrite): `src/features/use-document-visibility/demo.tsx`

**Interfaces:**

- Produces: demo que torna o efeito visível — cronômetro que conta só enquanto a aba está visível e pausa quando oculta.

- [ ] **Step 1: Reescrever `demo.tsx`**

```tsx
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { useDocumentVisibility } from './index'

function format(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function Demo() {
  const visibility = useDocumentVisibility()
  const visible = visibility === 'visible'
  const [seconds, setSeconds] = useState(0)

  // The interval only runs while the tab is visible: the effect re-subscribes
  // whenever `visible` flips, so hiding the tab clears it and showing it again
  // restarts the tick. That's the visibility signal made tangible.
  useEffect(() => {
    if (!visible) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [visible])

  return (
    <div className="space-y-3">
      <div role="status" aria-live="polite" className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn('size-3 rounded-full', visible ? 'bg-push' : 'bg-muted-foreground')}
        />
        <span className="font-mono font-semibold text-3xl tabular-nums">{format(seconds)}</span>
        <span className="text-muted-foreground text-sm">
          {visible ? 'contando…' : 'pausado (aba oculta)'}
        </span>
      </div>
      <p className="text-muted-foreground text-sm">
        Este cronômetro conta o tempo em que a aba esteve <strong>visível</strong>. Troque de aba ou
        minimize a janela por alguns segundos e volte — ele pausou enquanto{' '}
        <code>visibilityState</code> era <code>hidden</code> e retomou ao voltar.
      </p>
    </div>
  )
}
```

- [ ] **Step 2: Verificar**

Run: `pnpm exec tsc -b && pnpm exec biome check --write src/features/use-document-visibility/demo.tsx`
Then: `pnpm exec biome check src/features/use-document-visibility/demo.tsx && pnpm vitest run src/features/use-document-visibility`
Expected: sem erros; teste do hook continua passando (o demo não tem teste próprio).

---

### Task 16: Verificação final

**Files:** nenhum (apenas verificação).

- [ ] **Step 1: Registry + build types + lint + testes**

Run: `pnpm registry`
Run: `pnpm exec tsc -b`
Run: `pnpm exec biome check src`
Run: `pnpm vitest run`
Expected: 18 itens no registry; tsc limpo; biome exit 0 (resta só o warning conhecido de `ui/sidebar.tsx`); TODOS os testes passam (8 antigos + 9 novos com teste — todos os hooks novos têm teste).

- [ ] **Step 2: Verificação visual (somente se solicitado)**

O usuário pediu para pular a etapa de Playwright por padrão. Só executar se ele pedir: conferir sidebar com 18 hooks (scroll do shadcn, nomes sem corte, badges alinhados), páginas dos hooks novos, "Por que assim" ausente nos simples sem notes, demo do useDocumentVisibility pausando.

---

## Self-Review

- **Cobertura:** 10 hooks (Tasks 2–11), categorias (Task 1), wiring (Task 12), reorg "why" condicional (Task 13), ScrollArea (Task 14), demo docVisibility (Task 15), verificação (Task 16). ✔
- **Taxonomia:** network/layout reutilizadas; browser/state/utilities novas — batem com a tabela aprovada. ✔
- **kind/source:** presentes só nos 4 de fonte externa; ausentes nos 6 simples. ✔
- **Snapshot rule:** useNetworkState e useWindowScroll usam store-por-primitivo + useMemo. ✔
- **Placeholders:** nenhum; todo código completo. Atenção explícita ao import `usePrevious` (sem cirílico) na Task 12.
- **Dependências entre tasks:** demo de usePrevious usa useCounter (Task 7 antes da 8); demo de useClickOutside usa useToggle (Task 6 antes da 11) — ordem respeitada. Barrels `@/features/<id>` resolvem para `index.ts`.
- **tsc completo:** só fecha após a Task 12 (wiring) porque o registry importa as metas; tasks de hook verificam via teste + biome.

```

```
