# @msp/hooks — Redesign do site (intro enxuta + instalação com marca)

Data: 2026-06-23
Status: Implementado

## Contexto

O site hoje posiciona o projeto como copy-paste/registry shadcn. A decisão nova:
distribuir via um **CLI próprio `@msp/hooks`** (estilo shadcn) que copia só os
hooks escolhidos para a pasta `hooks/` do usuário. O CLI em si é um **sub-projeto
separado** (spec próprio); este spec cobre apenas o **site**.

Objetivos:

1. Introduction enxuta, no espírito do usehooks-ts.
2. Conteúdo técnico pesado sai da intro e vai para uma página **Concepts** dedicada
   (mais notes específicas migrando para os hooks quando couber).
3. Bloco de instalação por hook com a marca `@msp/hooks add <hook>` e seleção de
   package manager (npm/pnpm/yarn/bun), mantendo a opção de copiar o código.

Fora de escopo: construir/publicar o CLI `@msp/hooks` (vira spec/plano próprio).

## Decomposição

- **Sub-projeto 1 (este spec):** Redesign do site. Não depende do CLI existir —
  apenas exibe o comando da marca.
- **Sub-projeto 2 (futuro):** CLI `@msp/hooks` publicável que consome o registry
  hospedado (`/r/<id>.json`) e escreve os arquivos no projeto do usuário.

## Mudanças

### 1. Introduction — `src/routes/index.tsx`

Reduzir para o essencial:

- **Hero:** título + uma frase. Ex.: "Coleção de hooks React em TypeScript, feita
  sobre `useSyncExternalStore`. Adicione só os que precisar."
- **Features (4 itens)**, claims honestos hoje:
  - **TypeScript** — tipos pensados para leitura.
  - **Só o que precisa** — o CLI adiciona apenas os hooks que você usa; sem
    dependência de runtime.
  - **SSR-safe / sem tearing** — feito sobre `useSyncExternalStore`, com
    `getServerSnapshot` honesto.
  - **Testado** — todos os 8 hooks têm testes (vitest). Verificado.
- **Install curto:** uma linha apontando o comando da marca + link para
  `/installation`.
- **Grid de hooks:** mantém o atual (cards por categoria).

Remover as seções `O problema`, `O contrato`, `push vs pull`, `Os princípios` e o
TOC correspondente. Novo TOC enxuto: `features`, `install`, `hooks`.

### 2. Nova página Concepts — `src/routes/concepts.tsx`

Recebe o deep-dive removido da intro, praticamente intacto:

- `O problema com useState + useEffect` (exemplo WRONG).
- `O contrato de useSyncExternalStore` (exemplo do contrato + RIGHT).
- `push vs pull` (os dois cards com `KindBadge`).
- `Os princípios` (lista ordenada).

Usa `DocLayout` + TOC, mesmo padrão das outras páginas. Rota `/concepts`,
label "Concepts" no grupo "Getting Started" da sidebar.

### 3. Sidebar — `src/components/app-sidebar.tsx`

- Adicionar item "Concepts" no submenu "Getting Started", após "Installation".
- **Largura:** alargar a sidebar para que nomes longos não cortem com "...".
  Hoje `--sidebar-width` (16rem) + `truncate` + badge corta `usePreferredColorScheme`
  e `useDocumentVisibility`. Correção:
  - Setar `--sidebar-width` maior no `SidebarProvider` (ex.: `18rem`/`19rem`),
    dimensionado pelo nome mais longo (`usePreferredColorScheme`, 23 chars) + badge.
  - Remover `truncate` do nome do hook no item de submenu; nome nunca pode cortar.
  - **Vale para todas as larguras de dispositivo.** No mobile (Sheet) usar a mesma
    largura suficiente via `--sidebar-width-mobile` (ou herdar), garantindo que o
    nome completo apareça também no menu mobile. Verificar em desktop e mobile.

### 4. Package manager tabs — `src/components/package-manager-tabs.tsx` (novo)

Componente reutilizável. Recebe os argumentos do comando (ex.: `add useOnline`) e
renderiza abas npm/pnpm/yarn/bun com o runner correto:

| PM   | Comando                             |
| ---- | ----------------------------------- |
| npm  | `npx @msp/hooks add useOnline`      |
| pnpm | `pnpm dlx @msp/hooks add useOnline` |
| yarn | `yarn dlx @msp/hooks add useOnline` |
| bun  | `bunx @msp/hooks add useOnline`     |

Implementado com `Tabs` (shadcn) + `CodeBlock`. Sem estado global; `defaultValue="npm"`.

### 5. Bloco de instalação por hook — `src/components/install-tabs.tsx`

Reescrever para abas externas **CLI** | **Copiar código**:

- **CLI:** texto curto ("Adiciona `hooks/<id>/index.ts` ao seu projeto.") +
  `PackageManagerTabs` com args `add {hook.name}` (camel, ex. `useOnline`).
- **Copiar código:** texto + `CodeBlock` com `hook.code` (igual hoje, manual).

Remove o uso de `getInstallCommand` (comando shadcn cru) aqui.

### 6. Página Installation — `src/routes/installation.tsx`

Reescrever a narrativa:

- Hero: "Adicione hooks com o CLI `@msp/hooks` — estilo shadcn. Ele copia só os
  hooks escolhidos para o seu projeto. Ou copie o código manualmente."
- Seção "Adicionando um hook": `PackageManagerTabs` com `add useOnline` +
  menção à aba "Copiar código" nas páginas dos hooks.
- Manter "Pré-requisitos" (React 19, alias `@/`).
- Atualizar/remover a seção "Por que copy-paste" → "Por que um CLI" (CLI copia o
  código; você é dono do arquivo, sem dependência de runtime).

### 7. `getInstallCommand` — `src/registry/index.ts`

Não é mais usado pela UI. Mantido se o build do registry/CLI futuro precisar;
caso fique órfão, remover para evitar código morto. Decisão na implementação após
checar referências.

## Realocação do conteúdo técnico

- Deep-dive geral (problema/contrato/push-pull/princípios) → página **Concepts**.
- Notes específicas que já existem nos hooks permanecem; enriquecer caso a remoção
  da intro deixe algum conceito sem lar óbvio (ex.: "snapshot primitivo" cabe em
  `useWindowSize`). Edições de `meta.ts` pontuais, só quando agregar.

## Componentes e fronteiras

- `PackageManagerTabs` (novo): unidade isolada, entrada = string de args, saída =
  abas de comando. Reutilizada em Installation e InstallTabs.
- `InstallTabs`: compõe CLI (via PackageManagerTabs) + Copiar código.
- Páginas (`index`, `installation`, `concepts`): só layout/conteúdo, sem lógica.

## Testes / verificação

- `tsc -b` limpo, `biome check` limpo.
- Verificação visual (Playwright): intro enxuta, Concepts renderiza, install tabs
  trocam de PM, sidebar mostra Concepts, mobile OK.
- Sem testes unitários novos (mudança é de conteúdo/layout); os 8 testes de hook
  continuam passando.

## Riscos

- Claim "Testado" depende de todos os hooks terem teste — verificado (8/8).
- Marca `@msp/hooks add` exibida antes do CLI existir: aceito (sub-projeto 2 entrega
  o CLI). Texto não promete que já está publicado.
