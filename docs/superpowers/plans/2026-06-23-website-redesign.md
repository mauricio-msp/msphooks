# Redesign do site (@msp/hooks) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deixar a Introduction enxuta (estilo usehooks-ts), mover o conteúdo técnico para uma página Concepts, e trocar o bloco de instalação por um com a marca `@msp/hooks add <hook>` com seleção de package manager.

**Architecture:** App Vite + React 19 + TanStack Router (rotas file-based em `src/routes/`, `routeTree.gen.ts` é gerado pelo plugin do router durante `vite dev`/`build`). UI com shadcn (Tabs, Card). Novo componente reutilizável `PackageManagerTabs` é consumido pela página de instalação e pelo bloco por hook.

**Tech Stack:** React 19, TanStack Router, Tailwind v4, shadcn/ui (radix), Vite 8, Biome, Vitest.

## Global Constraints

- **Repo NÃO é git** → sem passos de commit. Cada task fecha com verificação (`tsc -b` + `biome check`).
- **Comando da marca, exato:** `<runner> @msp/hooks add <hookName>`, onde `hookName` é camelCase (`hook.name`, ex. `useOnline`). Runners: npm→`npx`, pnpm→`pnpm dlx`, yarn→`yarn dlx`, bun→`bunx`.
- **Sidebar:** nenhum nome de hook pode cortar com "..." em nenhuma largura (desktop e mobile). Sem `truncate` no nome.
- **Cores semânticas** (tokens), sem cores cruas. **Spacing com `gap-*`**, não `space-*` em layout novo (seguir regra shadcn; código existente com `space-y-*` pode permanecer onde já está).
- **Conteúdo em português**, com acentuação correta.
- `tsc -b` e `biome check src` devem passar limpos ao fim de cada task.

---

### Task 1: Componente `PackageManagerTabs`

**Files:**

- Create: `src/components/package-manager-tabs.tsx`

**Interfaces:**

- Consumes: `Tabs/TabsList/TabsTrigger/TabsContent` de `@/components/ui/tabs`, `CodeBlock` de `@/components/code-block`.
- Produces: `PackageManagerTabs({ args }: { args: string })` — renderiza abas npm/pnpm/yarn/bun com o comando `<runner> @msp/hooks <args>`. `defaultValue="npm"`.

- [ ] **Step 1: Criar o componente**

Create `src/components/package-manager-tabs.tsx`:

```tsx
import { CodeBlock } from '@/components/code-block'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Cada package manager invoca um binário remoto de forma diferente. `args` é
// tudo que vem depois do pacote, ex.: `add useOnline`.
const RUNNERS = [
  { value: 'npm', label: 'npm', runner: 'npx' },
  { value: 'pnpm', label: 'pnpm', runner: 'pnpm dlx' },
  { value: 'yarn', label: 'yarn', runner: 'yarn dlx' },
  { value: 'bun', label: 'bun', runner: 'bunx' },
] as const

export function PackageManagerTabs({ args }: { args: string }) {
  return (
    <Tabs defaultValue="npm" className="gap-3">
      <TabsList>
        {RUNNERS.map((r) => (
          <TabsTrigger key={r.value} value={r.value}>
            {r.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {RUNNERS.map((r) => (
        <TabsContent key={r.value} value={r.value}>
          <CodeBlock code={`${r.runner} @msp/hooks ${args}`} lang="bash" />
        </TabsContent>
      ))}
    </Tabs>
  )
}
```

- [ ] **Step 2: Verificar typecheck + lint**

Run: `pnpm exec tsc -b && pnpm exec biome check src/components/package-manager-tabs.tsx`
Expected: sem erros.

---

### Task 2: Reescrever `InstallTabs` (CLI | Copiar código)

**Files:**

- Modify (rewrite): `src/components/install-tabs.tsx`

**Interfaces:**

- Consumes: `PackageManagerTabs` (Task 1), `CodeBlock`, `Tabs/*`, `HookMeta` de `@/registry`.
- Produces: `InstallTabs({ hook }: { hook: HookMeta })` — abas externas `cli`/`manual`; CLI usa `PackageManagerTabs args={`add ${hook.name}`}`.

- [ ] **Step 1: Reescrever o arquivo inteiro**

Replace conteúdo de `src/components/install-tabs.tsx` por:

```tsx
import { CodeBlock } from '@/components/code-block'
import { PackageManagerTabs } from '@/components/package-manager-tabs'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { HookMeta } from '@/registry'

export function InstallTabs({ hook }: { hook: HookMeta }) {
  return (
    <Tabs defaultValue="cli" className="gap-3">
      <TabsList>
        <TabsTrigger value="cli">CLI</TabsTrigger>
        <TabsTrigger value="manual">Copiar código</TabsTrigger>
      </TabsList>

      <TabsContent value="cli" className="space-y-2">
        <p className="text-muted-foreground text-sm">
          Adiciona <code>hooks/{hook.id}/index.ts</code> ao seu projeto.
        </p>
        <PackageManagerTabs args={`add ${hook.name}`} />
      </TabsContent>

      <TabsContent value="manual" className="space-y-2">
        <p className="text-muted-foreground text-sm">
          Crie <code>hooks/{hook.id}/index.ts</code> e cole a implementação:
        </p>
        <CodeBlock code={hook.code} lang="tsx" />
      </TabsContent>
    </Tabs>
  )
}
```

Nota: `getInstallCommand` deixa de ser importado aqui (limpeza na Task 7).

- [ ] **Step 2: Verificar typecheck + lint**

Run: `pnpm exec tsc -b && pnpm exec biome check src/components/install-tabs.tsx`
Expected: sem erros.

---

### Task 3: Nova página Concepts (`/concepts`)

**Files:**

- Create: `src/routes/concepts.tsx`

**Interfaces:**

- Consumes: `DocLayout`, `CodeBlock`, `KindBadge`, `TocItem`.
- Produces: rota `/concepts` (componente `Concepts`). Após criar, `routeTree.gen.ts` é regenerado pelo `vite dev`/`build` (ver Task 8).

- [ ] **Step 1: Criar a rota com o deep-dive**

Create `src/routes/concepts.tsx` (conteúdo movido da Introduction antiga, intacto):

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import { KindBadge } from '@/components/kind-badge'
import type { TocItem } from '@/components/table-of-contents'

export const Route = createFileRoute('/concepts')({
  component: Concepts,
})

const TOC: TocItem[] = [
  { id: 'problema', label: 'O problema' },
  { id: 'contrato', label: 'O contrato' },
  { id: 'push-pull', label: 'push vs pull' },
  { id: 'principios', label: 'Princípios' },
]

const CONTRACT_EXAMPLE = `const value = useSyncExternalStore(
  subscribe,        // (onChange) => unsubscribe  — assina a fonte
  getSnapshot,      // () => valor atual no cliente
  getServerSnapshot // () => valor no servidor / antes da hidratação
)`

const WRONG_EXAMPLE = `// ❌ O padrão comum — e por que falha
function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener("online", update)
    window.addEventListener("offline", update)
    return () => {
      window.removeEventListener("online", update)
      window.removeEventListener("offline", update)
    }
  }, [])
  return online
}
// Lê navigator.onLine no render inicial e DE NOVO no effect.
// Entre os dois há uma janela onde a UI mostra um valor desatualizado
// (tearing). Em SSR, navigator nem existe — quebra ou diverge na hidratação.`

const RIGHT_EXAMPLE = `// ✅ O contrato correto
function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange)
  window.addEventListener("offline", onChange)
  return () => {
    window.removeEventListener("online", onChange)
    window.removeEventListener("offline", onChange)
  }
}

function useOnline() {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine, // getSnapshot
    () => true,             // getServerSnapshot (otimista)
  )
}`

function Prose({ children }: { children: React.ReactNode }) {
  return <p className="leading-relaxed text-muted-foreground">{children}</p>
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 border-b pb-1.5 font-semibold text-2xl tracking-tight">
      {children}
    </h2>
  )
}

function Concepts() {
  return (
    <DocLayout toc={TOC}>
      <header className="space-y-3">
        <p className="font-mono text-muted-foreground text-sm">Getting Started</p>
        <h1 className="font-semibold text-4xl tracking-tight">Concepts</h1>
        <p className="text-balance text-lg text-muted-foreground">
          Por que estes hooks são construídos sobre{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
            useSyncExternalStore
          </code>{' '}
          — o contrato que o React criou exatamente para ler de fontes externas. Sem tearing, com
          SSR resolvido e com tipos pensados para leitura.
        </p>
      </header>

      <section className="space-y-4">
        <H2 id="problema">O problema com useState + useEffect</H2>
        <Prose>
          A maioria dos hooks que leem do browser segue o mesmo molde: <code>useState</code> com um
          valor inicial e um <code>useEffect</code> que assina eventos e chama <code>setState</code>
          . Funciona na maior parte do tempo — e é justamente o "na maior parte" que é o problema.
        </Prose>
        <CodeBlock code={WRONG_EXAMPLE} lang="tsx" />
        <Prose>
          Há três falhas estruturais aqui: <strong>tearing</strong> (partes da árvore renderizam com
          valores diferentes da mesma fonte no mesmo commit), uma{' '}
          <strong>janela de inconsistência</strong> entre o valor inicial e o que o effect lê depois
          da montagem, e <strong>SSR quebrado</strong> — no servidor não há <code>navigator</code>,{' '}
          <code>window</code> nem <code>matchMedia</code>.
        </Prose>
      </section>

      <section className="space-y-4">
        <H2 id="contrato">O contrato de useSyncExternalStore</H2>
        <Prose>
          <code>useSyncExternalStore</code> é a API oficial do React para sincronizar com um store
          fora do React. Você descreve a fonte com três funções e o React cuida do resto — incluindo
          consistência sob renderização concorrente.
        </Prose>
        <CodeBlock code={CONTRACT_EXAMPLE} lang="ts" copyable={false} />
        <Prose>
          O mesmo <code>useOnline</code>, agora correto: uma assinatura, leitura síncrona da verdade
          e um snapshot de servidor honesto.
        </Prose>
        <CodeBlock code={RIGHT_EXAMPLE} lang="tsx" />
      </section>

      <section className="space-y-4">
        <H2 id="push-pull">push vs pull</H2>
        <Prose>
          Toda fonte externa é de um de dois tipos, e cada hook declara o seu com um badge:
        </Prose>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-lg border bg-muted/30 p-4">
            <KindBadge kind="push" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Só notificam por callback — não há valor para "puxar", apenas eventos que disparam
              quando algo muda. <code>online</code>/<code>offline</code>, geolocation.
            </p>
          </div>
          <div className="space-y-2 rounded-lg border bg-muted/30 p-4">
            <KindBadge kind="pull" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Têm um getter síncrono que pode ser lido a qualquer momento <em>e</em> emitem eventos
              de mudança. <code>matchMedia.matches</code>, <code>innerWidth</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <H2 id="principios">Os princípios</H2>
        <ol className="space-y-3">
          {[
            [
              'Snapshot primitivo ou referência estável',
              'Retornar { width, height } novo a cada getSnapshot quebra a comparação por Object.is e causa loop infinito. Uma chamada por valor primitivo; o objeto se monta no consumidor com useMemo.',
            ],
            [
              'useCallback no subscribe é correção, não otimização',
              'Quando subscribe depende de um argumento (a query), identidade instável faz o store re-assinar a fonte a cada render — um listener piscando que pode perder mudanças.',
            ],
            [
              'Sempre getServerSnapshot',
              'Com um default honesto por hook: useOnline assume true (otimista), useMediaQuery devolve o defaultValue configurável.',
            ],
            [
              'Tipos pensados para DX',
              'Retornos simples e legíveis, generics só onde agregam, sem any, opções via objeto com defaults.',
            ],
          ].map(([title, body]) => (
            <li key={title} className="rounded-lg border bg-muted/30 p-4">
              <p className="font-medium">{title}</p>
              <p className="mt-1 text-muted-foreground text-sm leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
      </section>
    </DocLayout>
  )
}
```

- [ ] **Step 2: Verificar lint (typecheck completo fica na Task 8, após regen do routeTree)**

Run: `pnpm exec biome check src/routes/concepts.tsx`
Expected: sem erros. (Nota: `tsc -b` pode acusar tipos de rota até `routeTree.gen.ts` ser regenerado na Task 8.)

---

### Task 4: Sidebar — link Concepts + largura sem truncamento

**Files:**

- Modify: `src/components/app-sidebar.tsx`
- Modify: `src/routes/__root.tsx` (passar `--sidebar-width` no `SidebarProvider`)

**Interfaces:**

- Consumes: nada novo.
- Produces: sidebar com item "Concepts" e largura suficiente; nomes sem `truncate`.

- [ ] **Step 1: Adicionar item "Concepts" no submenu Getting Started**

Em `src/components/app-sidebar.tsx`, após o `SidebarMenuSubItem` do "Installation", adicionar:

```tsx
;<SidebarMenuSubItem>
  <SidebarMenuSubButton asChild className={subActive}>
    <Link to="/concepts" onClick={closeOnMobile}>
      Concepts
    </Link>
  </SidebarMenuSubButton>
</SidebarMenuSubItem>
```

- [ ] **Step 2: Remover `truncate` do nome do hook**

Em `src/components/app-sidebar.tsx`, na linha do nome do hook dentro do `Link` de hooks, trocar:

```tsx
;<span className="truncate font-mono">{hook.name}</span>
```

por:

```tsx
;<span className="font-mono">{hook.name}</span>
```

- [ ] **Step 3: Alargar a sidebar (desktop e mobile)**

Em `src/routes/__root.tsx`, passar estilo de largura ao `SidebarProvider`. Trocar:

```tsx
    <SidebarProvider>
```

por:

```tsx
    <SidebarProvider
      style={
        {
          '--sidebar-width': '20rem',
          '--sidebar-width-mobile': '20rem',
        } as React.CSSProperties
      }
    >
```

E garantir o import de tipo no topo de `src/routes/__root.tsx`:

```tsx
import type * as React from 'react'
```

(19rem ≈ 304px: cabe `usePreferredColorScheme` em mono + badge `pull` à direita, com folga. Ajustar para 20rem se ainda faltar — confirmado visualmente na Task 8.)

- [ ] **Step 4: Verificar typecheck + lint**

Run: `pnpm exec tsc -b && pnpm exec biome check src/components/app-sidebar.tsx src/routes/__root.tsx`
Expected: sem erros. (Se `tsc` acusar `/concepts`, é o routeTree desatualizado — regenera na Task 8; rode esta verificação novamente após a Task 8.)

---

### Task 5: Introduction enxuta

**Files:**

- Modify (rewrite): `src/routes/index.tsx`

**Interfaces:**

- Consumes: `DocLayout`, `KindBadge`, `PackageManagerTabs` (Task 1), `TocItem`, `Card/*`, `hookGroups`, `Link`.
- Produces: rota `/` enxuta (hero + features + install + grid).

- [ ] **Step 1: Reescrever `src/routes/index.tsx`**

Replace o arquivo inteiro por:

```tsx
import { createFileRoute, Link } from '@tanstack/react-router'
import { DocLayout } from '@/components/doc-layout'
import { KindBadge } from '@/components/kind-badge'
import { PackageManagerTabs } from '@/components/package-manager-tabs'
import type { TocItem } from '@/components/table-of-contents'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hookGroups } from '@/registry'

export const Route = createFileRoute('/')({
  component: Introduction,
})

const TOC: TocItem[] = [
  { id: 'features', label: 'Features' },
  { id: 'install', label: 'Install' },
  { id: 'hooks', label: 'Hooks' },
]

const FEATURES: [string, string][] = [
  ['TypeScript', 'Escrito em TypeScript, com tipos pensados para leitura.'],
  ['Só o que precisa', 'O CLI adiciona apenas os hooks que você usa — sem dependência de runtime.'],
  ['SSR-safe, sem tearing', 'Feito sobre useSyncExternalStore, com getServerSnapshot honesto.'],
  ['Testado', 'Todos os hooks têm testes com vitest.'],
]

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 border-b pb-1.5 font-semibold text-2xl tracking-tight">
      {children}
    </h2>
  )
}

function Prose({ children }: { children: React.ReactNode }) {
  return <p className="leading-relaxed text-muted-foreground">{children}</p>
}

function Introduction() {
  return (
    <DocLayout toc={TOC}>
      <header className="space-y-3">
        <p className="font-mono text-muted-foreground text-sm">Getting Started</p>
        <h1 className="font-semibold text-4xl tracking-tight">Introduction</h1>
        <p className="text-balance text-lg text-muted-foreground">
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
            @msp/hooks
          </code>{' '}
          é uma coleção de hooks React em TypeScript, feita sobre{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
            useSyncExternalStore
          </code>
          . Adicione só os que precisar — via CLI ou copiando o código. Os{' '}
          <Link to="/concepts" className="font-medium text-foreground underline underline-offset-4">
            conceitos
          </Link>{' '}
          explicam o porquê.
        </p>
      </header>

      <section className="space-y-4">
        <H2 id="features">Features</H2>
        <div className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map(([title, body]) => (
            <div key={title} className="rounded-lg border bg-muted/30 p-4">
              <p className="font-medium">{title}</p>
              <p className="mt-1 text-muted-foreground text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <H2 id="install">Install</H2>
        <Prose>
          Adicione um hook com o CLI. Por exemplo, o <code>useOnline</code>:
        </Prose>
        <PackageManagerTabs args="add useOnline" />
        <Prose>
          Veja a{' '}
          <Link
            to="/installation"
            className="font-medium text-foreground underline underline-offset-4"
          >
            instalação
          </Link>{' '}
          completa, incluindo pré-requisitos e a opção de copiar o código.
        </Prose>
      </section>

      <section className="space-y-4">
        <H2 id="hooks">Hooks</H2>
        {hookGroups.map((group) => (
          <div key={group.category} className="space-y-3">
            <div>
              <h3 className="font-medium">{group.label}</h3>
              <p className="text-muted-foreground text-sm">{group.description}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {group.hooks.map((hook) => (
                <Link
                  key={hook.id}
                  to="/hooks/$hookId"
                  params={{ hookId: hook.id }}
                  className="group"
                >
                  <Card className="h-full transition-colors group-hover:border-ring">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between gap-2">
                        <span className="font-mono text-base">{hook.name}</span>
                        {hook.kind ? <KindBadge kind={hook.kind} /> : null}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-muted-foreground text-sm">
                      {hook.summary}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </DocLayout>
  )
}
```

- [ ] **Step 2: Verificar lint**

Run: `pnpm exec biome check src/routes/index.tsx`
Expected: sem erros. (typecheck completo na Task 8.)

---

### Task 6: Installation — narrativa do CLI

**Files:**

- Modify (rewrite): `src/routes/installation.tsx`

**Interfaces:**

- Consumes: `DocLayout`, `CodeBlock`, `PackageManagerTabs` (Task 1), `TocItem`, `hooks`, `Link`.
- Produces: rota `/installation` com narrativa de CLI + copiar código.

- [ ] **Step 1: Reescrever `src/routes/installation.tsx`**

Replace o arquivo inteiro por:

```tsx
import { createFileRoute, Link } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import { PackageManagerTabs } from '@/components/package-manager-tabs'
import type { TocItem } from '@/components/table-of-contents'
import { hooks } from '@/registry'

export const Route = createFileRoute('/installation')({
  component: Installation,
})

const TOC: TocItem[] = [
  { id: 'cli', label: 'Adicionando um hook' },
  { id: 'por-que', label: 'Por que um CLI' },
  { id: 'pre-requisitos', label: 'Pré-requisitos' },
  { id: 'proximo', label: 'Próximo passo' },
]

const ALIAS_EXAMPLE = `// tsconfig.json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}`

const EXAMPLE = hooks[0]
const EXAMPLE_ID = EXAMPLE?.id ?? 'use-online'
const EXAMPLE_NAME = EXAMPLE?.name ?? 'useOnline'

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 border-b pb-1.5 font-semibold text-2xl tracking-tight">
      {children}
    </h2>
  )
}

function Prose({ children }: { children: React.ReactNode }) {
  return <p className="leading-relaxed text-muted-foreground">{children}</p>
}

function Installation() {
  return (
    <DocLayout toc={TOC}>
      <header className="space-y-3">
        <p className="font-mono text-muted-foreground text-sm">Getting Started</p>
        <h1 className="font-semibold text-4xl tracking-tight">Installation</h1>
        <p className="text-balance text-lg text-muted-foreground">
          Adicione hooks com o CLI{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
            @msp/hooks
          </code>{' '}
          — no estilo do shadcn/ui. Ele copia só os hooks escolhidos para o seu projeto. Ou copie a
          implementação manualmente.
        </p>
      </header>

      <section className="space-y-4">
        <H2 id="cli">Adicionando um hook</H2>
        <Prose>
          Rode o comando com o package manager que você usa. O hook vai para{' '}
          <code>hooks/&lt;nome&gt;/index.ts</code>:
        </Prose>
        <PackageManagerTabs args={`add ${EXAMPLE_NAME}`} />
        <Prose>
          Para adicionar vários de uma vez, liste os nomes:{' '}
          <code>add useOnline useGeolocation</code>. Cada página de hook também traz a aba{' '}
          <strong>Copiar código</strong>, caso prefira colar a implementação à mão.
        </Prose>
      </section>

      <section className="space-y-4">
        <H2 id="por-que">Por que um CLI</H2>
        <Prose>
          Um hook de ~30 linhas não merece uma dependência de runtime, um changelog ou uma camada de
          breaking changes. O CLI copia o arquivo para o seu repositório: versionado, tipado e
          editável. Você é dono do código e o adapta como quiser — nada fica escondido atrás de um
          pacote.
        </Prose>
      </section>

      <section className="space-y-4">
        <H2 id="pre-requisitos">Pré-requisitos</H2>
        <Prose>
          React 19+. Os exemplos usam o alias <code>@/</code> apontando para <code>src/</code>. Se
          você ainda não tem, configure:
        </Prose>
        <CodeBlock code={ALIAS_EXAMPLE} lang="ts" />
        <Prose>
          Sem o alias, basta ajustar os imports para o caminho relativo da sua estrutura.
        </Prose>
      </section>

      <section className="space-y-3">
        <H2 id="proximo">Próximo passo</H2>
        <Prose>
          Escolha um hook na barra lateral. Comece por{' '}
          <Link
            to="/hooks/$hookId"
            params={{ hookId: EXAMPLE_ID }}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {EXAMPLE_NAME}
          </Link>{' '}
          — o caso mais limpo.
        </Prose>
      </section>
    </DocLayout>
  )
}
```

- [ ] **Step 2: Verificar lint**

Run: `pnpm exec biome check src/routes/installation.tsx`
Expected: sem erros. (typecheck completo na Task 8.)

---

### Task 7: Limpeza de `getInstallCommand`

**Files:**

- Modify: `src/registry/index.ts`

**Interfaces:**

- Produces: remoção de função órfã (se confirmado sem uso).

- [ ] **Step 1: Confirmar que `getInstallCommand` não é mais usado**

Run: `pnpm exec rg -n "getInstallCommand" src`
Expected: apenas a definição em `src/registry/index.ts` (nenhum import/uso). Se aparecer qualquer uso, parar e revisar (não remover).

- [ ] **Step 2: Remover a função e seu doc-comment**

Em `src/registry/index.ts`, remover o bloco:

```tsx
/**
 * The shadcn-style install command. We use the live origin so the printed URL
 * is correct both locally and once deployed: `https://<host>/r/<id>.json`.
 */
export function getInstallCommand(id: string): string {
  const origin = typeof window === 'undefined' ? 'https://msp-hooks.dev' : window.location.origin
  return `npx shadcn@latest add ${origin}/r/${id}.json`
}
```

- [ ] **Step 3: Verificar typecheck + lint**

Run: `pnpm exec tsc -b && pnpm exec biome check src/registry/index.ts`
Expected: sem erros. (Se `tsc` acusar `/concepts`, regenera na Task 8.)

---

### Task 8: Regenerar routeTree + verificação completa (desktop e mobile)

**Files:**

- Auto-gerado: `src/routeTree.gen.ts` (via plugin do router)

**Interfaces:**

- Consumes: todas as tasks anteriores.
- Produces: build limpo + confirmação visual.

- [ ] **Step 1: Regenerar `routeTree.gen.ts` subindo o dev server**

Run (background): `pnpm dev`
Aguardar a porta (5173 ou alternativa). O plugin `@tanstack/router-plugin` regenera `src/routeTree.gen.ts` incluindo a rota `/concepts` ao iniciar.

Confirmar: `pnpm exec rg -n "concepts" src/routeTree.gen.ts`
Expected: rota `/concepts` presente.

- [ ] **Step 2: Typecheck + lint completos**

Run: `pnpm exec tsc -b && pnpm exec biome check src`
Expected: sem erros. (Agora `to="/concepts"` resolve.)

- [ ] **Step 3: Verificação visual com Playwright (desktop)**

Navegar `http://localhost:<porta>/` em viewport 1280×800 e confirmar:

- Introduction enxuta: hero + Features (4 cards) + Install (abas npm/pnpm/yarn/bun) + grid de Hooks. Sem as seções antigas (problema/contrato/push-pull/princípios).
- Trocar de aba de package manager muda o comando (`npx` → `pnpm dlx` → `yarn dlx` → `bunx`), sempre `@msp/hooks add useOnline`.
- Sidebar mostra "Concepts" em Getting Started.
- **Nenhum nome de hook cortado com "..."** (checar `usePreferredColorScheme`, `useDocumentVisibility`).
- Abrir `/concepts`: as 4 seções renderizam.
- Abrir uma página de hook: bloco de instalação com abas CLI | Copiar código; CLI mostra as abas de PM.

- [ ] **Step 4: Verificação visual com Playwright (mobile)**

Resize 390×780, abrir o Sheet pelo `SidebarTrigger` e confirmar:

- Menu mobile mostra "Concepts".
- **Nenhum nome de hook cortado** no menu mobile (largura `--sidebar-width-mobile` = 19rem). Se cortar, aumentar para 20rem em `__root.tsx` e reverificar.
- Navegar por um item fecha o Sheet.

- [ ] **Step 5: Parar o dev server e limpar artefatos**

Parar o processo de `pnpm dev`. Remover quaisquer screenshots/`.playwright-mcp` gerados na raiz.

- [ ] **Step 6: Atualizar o spec status**

Em `docs/superpowers/specs/2026-06-23-website-redesign-design.md`, trocar `Status: Aprovação pendente` por `Status: Implementado`.

---

## Self-Review

- **Cobertura do spec:**
  - Intro enxuta → Task 5. ✔
  - Página Concepts + link sidebar → Tasks 3, 4. ✔
  - Features (4 claims) → Task 5 (`FEATURES`). ✔
  - PackageManagerTabs (npm/pnpm/yarn/bun, `@msp/hooks add <hook>`) → Task 1. ✔
  - InstallTabs CLI | Copiar código → Task 2. ✔
  - Installation reescrita → Task 6. ✔
  - Sidebar largura sem truncamento, desktop e mobile → Task 4 + verificação Task 8. ✔
  - Limpeza `getInstallCommand` → Task 7. ✔
  - Realocação técnica → Task 3 (Concepts recebe o deep-dive). ✔
- **Placeholders:** nenhum TODO/TBD; todo código completo.
- **Consistência de tipos:** `PackageManagerTabs({ args })` usado igual em Tasks 2, 5, 6. `hook.name` (camel) no comando em todos os lugares. `hook.id` (kebab) nos caminhos `hooks/<id>/index.ts`.
- **Nota de ordem:** `tsc -b` completo só passa após Task 8 (regen do routeTree por causa de `/concepts`); tasks intermediárias verificam via `biome` + `tsc` tolerando o erro de rota até lá.

```

```
