import Link from 'next/link'
import type { ReactNode } from 'react'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import { GROUP_ICONS, ICON_PERIOD } from '@/components/group-icons'
import { LoopIcon } from '@/components/loop-icon'
import type { TocItem } from '@/components/table-of-contents'
import { AUTHOR, jsonLd, REPO_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import { hookGroups, hooks } from '@/registry'

const TOC: TocItem[] = [
  { id: 'por-que', label: 'Por que' },
  { id: 'como-usar', label: 'Como usar' },
  { id: 'hooks', label: 'Hooks' },
]

const POINTS: [string, string][] = [
  [
    'Sem pacote',
    'Nada para instalar nem atualizar. Você copia o arquivo, ele entra no seu repositório e passa a ser seu.',
  ],
  [
    'Feitos sobre useSyncExternalStore',
    'Quem lê do navegador usa o contrato que o React criou para isso: sem tearing e com um valor definido para o servidor.',
  ],
  [
    'Prontos para SSR',
    'Este site é gerado estaticamente com Next.js, então cada hook passa por renderização no servidor e hidratação de verdade.',
  ],
  ['Testados', 'Cada hook tem testes com Vitest, incluindo os casos de borda corrigidos.'],
]

const ALIAS_EXAMPLE = `// tsconfig.json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}`

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 text-2xl font-semibold tracking-tight">
      {children}
    </h2>
  )
}

const WEBSITE_JSON_LD = jsonLd({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  inLanguage: 'pt-BR',
  author: { '@type': 'Person', ...AUTHOR },
  sameAs: [REPO_URL],
})

export default function Home() {
  return (
    <DocLayout toc={TOC}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: WEBSITE_JSON_LD }} />
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          Hooks React para <span className="brand-text">copiar e colar</span>
        </h1>
        <p className="text-lg text-balance text-muted-foreground">
          {hooks.length} hooks em TypeScript para o que o dia a dia pede: viewport, storage, rede,
          timers e eventos. Leia a implementação, veja a demo e copie o arquivo. Os{' '}
          <Link href="/concepts/" className="font-medium text-primary underline underline-offset-4">
            conceitos
          </Link>{' '}
          explicam as decisões.
        </p>
      </header>

      <section className="space-y-4">
        <H2 id="por-que">Por que</H2>
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
          {POINTS.map(([title, body]) => (
            <div key={title} className="bg-card p-5">
              <dt className="font-medium">{title}</dt>
              <dd className="mt-1 text-sm/relaxed text-muted-foreground">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-4">
        <H2 id="como-usar">Como usar</H2>
        <p className="leading-relaxed text-muted-foreground">
          Abra o hook, copie o código para{' '}
          <code className="font-mono text-foreground">src/hooks/</code> e importe. Quando um hook
          usa outro, a página mostra os dois arquivos. Precisa de React 19 ou mais recente, e os
          imports usam o alias <code className="font-mono text-foreground">@/</code> apontando para{' '}
          <code className="font-mono text-foreground">src/</code>. Sem o alias, troque pelo caminho
          relativo.
        </p>
        <CodeBlock code={ALIAS_EXAMPLE} lang="ts" />
      </section>

      <section className="space-y-6">
        <H2 id="hooks">Hooks</H2>
        {hookGroups.map((group) => {
          return (
            <div key={group.category} data-icon-trigger className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-brand-icon/10 text-brand-icon">
                  <LoopIcon
                    icon={GROUP_ICONS[group.category]}
                    period={ICON_PERIOD[group.category]}
                  />
                </span>
                <div>
                  <h3 className="font-semibold">{group.label}</h3>
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                </div>
              </div>
              <ul className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
                {group.hooks.map((hook) => (
                  <li key={hook.id} className="bg-card">
                    <Link
                      href={`/hooks/${hook.id}/`}
                      className="block h-full p-4 transition-colors hover:bg-muted/60"
                    >
                      <span className="font-mono text-sm font-medium">{hook.name}</span>
                      <span className="mt-1 block text-sm/relaxed text-muted-foreground">
                        {hook.summary}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </section>
    </DocLayout>
  )
}
