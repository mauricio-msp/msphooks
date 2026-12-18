import Link from 'next/link'
import type { ReactNode } from 'react'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import { GROUP_ICONS, ICON_PERIOD } from '@/components/group-icons'
import { LoopIcon } from '@/components/loop-icon'
import { RichText } from '@/components/rich-text'
import { languageTags, type Locale, localize } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'
import { AUTHOR, jsonLd, REPO_URL, SITE_NAME, SITE_URL } from '@/lib/site'
import { getHookGroups, hooks } from '@/registry'

interface HomeCopy {
  titleStart: string
  intro: string
  concepts: string
  introEnd: string
  why: { id: string; label: string }
  howToUse: { id: string; label: string }
  points: [string, string][]
  usage: string
}

const COPY: Record<Locale, HomeCopy> = {
  pt: {
    titleStart: 'Hooks React para',
    intro:
      'hooks em TypeScript para o que o dia a dia pede: viewport, storage, rede, timers e eventos. Leia a implementação, veja a demo e copie o arquivo. Os',
    concepts: 'conceitos',
    introEnd: 'explicam as decisões.',
    why: { id: 'por-que', label: 'Por que' },
    howToUse: { id: 'como-usar', label: 'Como usar' },
    points: [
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
    ],
    usage:
      'Abra o hook, copie o código para `src/hooks/` e importe. Quando um hook usa outro, a página mostra os dois arquivos. Precisa de React 19 ou mais recente, e os imports usam o alias `@/` apontando para `src/`. Sem o alias, troque pelo caminho relativo.',
  },
  en: {
    titleStart: 'React hooks to',
    intro:
      'hooks in TypeScript for everyday needs: viewport, storage, network, timers and events. Read the implementation, try the demo and copy the file. The',
    concepts: 'concepts',
    introEnd: 'explain the decisions.',
    why: { id: 'why', label: 'Why' },
    howToUse: { id: 'how-to-use', label: 'How to use' },
    points: [
      [
        'No package',
        'Nothing to install or update. You copy the file, it goes into your repository and it is yours.',
      ],
      [
        'Built on useSyncExternalStore',
        'Hooks that read from the browser use the contract React created for that: no tearing, and a defined value for the server.',
      ],
      [
        'Ready for SSR',
        'This site is statically generated with Next.js, so every hook goes through real server rendering and hydration.',
      ],
      ['Tested', 'Every hook has tests with Vitest, including the edge cases that were fixed.'],
    ],
    usage:
      'Open the hook, copy the code to `src/hooks/` and import it. When a hook uses another one, the page shows both files. You need React 19 or newer, and the imports use the `@/` alias pointing to `src/`. Without the alias, use the relative path.',
  },
}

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

const websiteJsonLd = (locale: Locale) =>
  jsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}${localize('/', locale)}`,
    description: messages[locale].site.description,
    inLanguage: languageTags[locale],
    author: { '@type': 'Person', ...AUTHOR },
    sameAs: [REPO_URL],
  })

export function HomePage({ locale }: { locale: Locale }) {
  const copy = COPY[locale]

  return (
    <DocLayout toc={[copy.why, copy.howToUse, { id: 'hooks', label: 'Hooks' }]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteJsonLd(locale) }}
      />
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          {copy.titleStart} <span className="brand-text">{messages[locale].site.copyAndPaste}</span>
        </h1>
        <p className="text-lg text-balance text-muted-foreground">
          {hooks.length} {copy.intro}{' '}
          <Link
            href={localize('/concepts/', locale)}
            className="font-medium text-primary underline underline-offset-4"
          >
            {copy.concepts}
          </Link>{' '}
          {copy.introEnd}
        </p>
      </header>

      <section className="space-y-4">
        <H2 id={copy.why.id}>{copy.why.label}</H2>
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
          {copy.points.map(([title, body]) => (
            <div key={title} className="bg-card p-5">
              <dt className="font-medium">{title}</dt>
              <dd className="mt-1 text-sm/relaxed text-muted-foreground">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-4">
        <H2 id={copy.howToUse.id}>{copy.howToUse.label}</H2>
        <p className="leading-relaxed text-muted-foreground">
          <RichText text={copy.usage} codeClassName="font-mono text-foreground" />
        </p>
        <CodeBlock code={ALIAS_EXAMPLE} lang="ts" />
      </section>

      <section className="space-y-6">
        <H2 id="hooks">Hooks</H2>
        {getHookGroups(locale).map((group) => {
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
                      href={localize(`/hooks/${hook.id}/`, locale)}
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
