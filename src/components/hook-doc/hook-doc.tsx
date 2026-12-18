import { ArrowLeftIcon } from '@/components/icons/arrow-left'
import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { HookName } from '@/components/hook-name'
import { LoopIcon } from '@/components/loop-icon'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import { RichText } from '@/components/rich-text'
import type { TocItem } from '@/components/table-of-contents'
import { type Locale, localize } from '@/lib/i18n/config'
import { messages, type Messages } from '@/lib/i18n/messages'
import {
  getHookDependencies,
  getHookNeighbors,
  type HookMeta,
  type HookParam,
  type HookReturn,
  type HookTypeAlias,
  type HookTypeField,
} from '@/registry'
import { demos } from '@/registry/demos'
import { readHookSource } from '@/registry/source'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

function TypeChip({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  )
}

function FieldsTable({
  rows,
  first,
  t,
}: {
  rows: (HookParam | HookTypeField)[]
  first: string
  t: Messages['hook']
}) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead className="border-b bg-muted/60 text-left">
          <tr>
            <th className="px-4 py-2 font-medium">{first}</th>
            <th className="px-4 py-2 font-medium">{t.type}</th>
            <th className="px-4 py-2 font-medium">{t.description}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b align-top last:border-0">
              <td className="px-4 py-2.5 font-mono whitespace-nowrap">
                {row.name}
                {row.optional ? <span className="text-muted-foreground">?</span> : null}
              </td>
              <td className="px-4 py-2.5">
                <TypeChip>{row.type}</TypeChip>
              </td>
              <td className="px-4 py-2.5 text-muted-foreground">
                <RichText text={row.description} />
                {row.defaultValue ? (
                  <span className="ml-1">
                    {t.defaultValue}: <TypeChip>{row.defaultValue}</TypeChip>.
                  </span>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Returns({ returns, t }: { returns: HookReturn; t: Messages['hook'] }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">{t.returns}</p>
      <p className="text-sm text-muted-foreground">
        <TypeChip>{returns.type}</TypeChip>: <RichText text={returns.description} />
      </p>
    </div>
  )
}

function TypeAlias({ alias, t }: { alias: HookTypeAlias; t: Messages['hook'] }) {
  return (
    <div className="space-y-2">
      <p className="text-sm">
        <TypeChip>{alias.name}</TypeChip>: <RichText text={alias.description} />
      </p>
      <FieldsTable rows={alias.fields} first={t.field} t={t} />
    </div>
  )
}

// Copy-paste only: the hook file, preceded by any sibling hooks it imports.
function HookCode({ hook, locale }: { hook: HookMeta; locale: Locale }) {
  const t = messages[locale].hook
  const deps = getHookDependencies(hook.id, locale)

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {t.copyTo} <TypeChip>src/hooks/</TypeChip> {t.andImport}
        {deps.length ? (
          <>
            {' '}
            {t.uses}{' '}
            {deps.map((dep, i) => (
              <span key={dep.id}>
                {i > 0 ? ` ${t.and} ` : ''}
                <TypeChip>{dep.name}</TypeChip>
              </span>
            ))}
            {deps.length > 1 ? t.copyFiles : t.copyFile}
          </>
        ) : null}
      </p>
      {[...deps, hook].map((file) => (
        <CodeBlock
          key={file.id}
          code={readHookSource(file.id)}
          lang="ts"
          filename={`src/hooks/${file.id}.ts`}
        />
      ))}
    </div>
  )
}

function NeighborLink({
  hook,
  direction,
  locale,
}: {
  hook: HookMeta
  direction: 'prev' | 'next'
  locale: Locale
}) {
  const t = messages[locale].hook
  const isNext = direction === 'next'

  return (
    <Link
      href={localize(`/hooks/${hook.id}/`, locale)}
      transitionTypes={[isNext ? 'nav-forward' : 'nav-back']}
      data-icon-trigger
      className={`flex flex-col gap-1 rounded-lg border p-4 transition-colors hover:border-primary ${isNext ? 'items-end text-right' : ''}`}
    >
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        {isNext ? null : <LoopIcon icon={ArrowLeftIcon} size={14} period={900} />}
        {isNext ? t.next : t.previous}
        {isNext ? <LoopIcon icon={ArrowRightIcon} size={14} period={900} /> : null}
      </span>
      <span className="font-mono text-sm font-medium sm:text-base">
        <HookName name={hook.name} />
      </span>
    </Link>
  )
}

export function HookDoc({ hook, locale }: { hook: HookMeta; locale: Locale }) {
  const t = messages[locale].hook
  const Demo = demos[hook.id]
  const { prev, next } = getHookNeighbors(hook.id, locale)

  const toc: TocItem[] = [
    { id: 'demo', label: 'Demo' },
    { id: 'code', label: t.code },
    { id: 'usage', label: t.usage },
    { id: 'api', label: 'API' },
    ...(hook.notes.length > 0 ? [{ id: 'why', label: t.why }] : []),
  ]

  return (
    <DocLayout toc={toc}>
      <header className="space-y-4">
        <h1 className="font-mono text-3xl font-semibold tracking-tight">
          <HookName name={hook.name} />
        </h1>
        <p className="text-lg text-balance text-muted-foreground">{hook.summary}</p>
        {hook.source ? (
          <p className="text-sm text-muted-foreground">
            {t.source}: <TypeChip>{hook.source}</TypeChip>
          </p>
        ) : null}
        <div className="space-y-3 leading-relaxed text-pretty">
          {hook.description.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      </header>

      <Section id="demo" title="Demo">
        <div className="rounded-lg border bg-card p-6">{Demo ? <Demo /> : null}</div>
      </Section>

      <Section id="code" title={t.code}>
        <HookCode hook={hook} locale={locale} />
      </Section>

      <Section id="usage" title={t.usage}>
        <CodeBlock code={hook.usage} lang="tsx" />
      </Section>

      <Section id="api" title="API">
        <CodeBlock code={hook.signature} lang="ts" copyable={false} />
        {hook.parameters?.length ? (
          <FieldsTable rows={hook.parameters} first={t.parameter} t={t} />
        ) : null}
        <Returns returns={hook.returns} t={t} />
        {hook.typeAliases?.length ? (
          <div className="space-y-4">
            <p className="text-sm font-medium">{t.types}</p>
            {hook.typeAliases.map((alias) => (
              <TypeAlias key={alias.name} alias={alias} t={t} />
            ))}
          </div>
        ) : null}
      </Section>

      {hook.notes.length > 0 ? (
        <Section id="why" title={t.why}>
          <dl className="divide-y rounded-lg border">
            {hook.notes.map((note) => (
              <div key={note.title} className="p-4">
                <dt className="font-medium">{note.title}</dt>
                <dd className="mt-1 text-sm/relaxed text-muted-foreground">
                  <RichText text={note.body} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      <footer className="grid grid-cols-2 gap-4 border-t pt-6">
        <div>{prev ? <NeighborLink hook={prev} direction="prev" locale={locale} /> : null}</div>
        <div>{next ? <NeighborLink hook={next} direction="next" locale={locale} /> : null}</div>
      </footer>
    </DocLayout>
  )
}
