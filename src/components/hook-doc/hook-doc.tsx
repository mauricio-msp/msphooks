import { ArrowLeftIcon } from '@/components/icons/arrow-left'
import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { LoopIcon } from '@/components/loop-icon'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import { RichText } from '@/components/rich-text'
import type { TocItem } from '@/components/table-of-contents'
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

function FieldsTable({ rows, first }: { rows: (HookParam | HookTypeField)[]; first: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead className="border-b bg-muted/60 text-left">
          <tr>
            <th className="px-4 py-2 font-medium">{first}</th>
            <th className="px-4 py-2 font-medium">Tipo</th>
            <th className="px-4 py-2 font-medium">Descrição</th>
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
                    Padrão: <TypeChip>{row.defaultValue}</TypeChip>.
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

function Returns({ returns }: { returns: HookReturn }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium">Retorno</p>
      <p className="text-sm text-muted-foreground">
        <TypeChip>{returns.type}</TypeChip>: <RichText text={returns.description} />
      </p>
    </div>
  )
}

function TypeAlias({ alias }: { alias: HookTypeAlias }) {
  return (
    <div className="space-y-2">
      <p className="text-sm">
        <TypeChip>{alias.name}</TypeChip>: <RichText text={alias.description} />
      </p>
      <FieldsTable rows={alias.fields} first="Campo" />
    </div>
  )
}

// Copy-paste only: the hook file, preceded by any sibling hooks it imports.
function HookCode({ hook }: { hook: HookMeta }) {
  const deps = getHookDependencies(hook.id)

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Copie para <TypeChip>src/hooks/</TypeChip> e importe.
        {deps.length ? (
          <>
            {' '}
            Este hook usa{' '}
            {deps.map((dep, i) => (
              <span key={dep.id}>
                {i > 0 ? ' e ' : ''}
                <TypeChip>{dep.name}</TypeChip>
              </span>
            ))}
            , então copie {deps.length > 1 ? 'esses arquivos' : 'esse arquivo'} também.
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

function NeighborLink({ hook, direction }: { hook: HookMeta; direction: 'prev' | 'next' }) {
  const isNext = direction === 'next'

  return (
    <Link
      href={`/hooks/${hook.id}/`}
      transitionTypes={[isNext ? 'nav-forward' : 'nav-back']}
      data-icon-trigger
      className={`flex flex-col gap-1 rounded-lg border p-4 transition-colors hover:border-primary ${isNext ? 'items-end text-right' : ''}`}
    >
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        {isNext ? null : <LoopIcon icon={ArrowLeftIcon} size={14} period={900} />}
        {isNext ? 'Próximo' : 'Anterior'}
        {isNext ? <LoopIcon icon={ArrowRightIcon} size={14} period={900} /> : null}
      </span>
      <span className="font-mono font-medium">{hook.name}</span>
    </Link>
  )
}

export function HookDoc({ hook }: { hook: HookMeta }) {
  const Demo = demos[hook.id]
  const { prev, next } = getHookNeighbors(hook.id)

  const toc: TocItem[] = [
    { id: 'demo', label: 'Demo' },
    { id: 'code', label: 'Código' },
    { id: 'usage', label: 'Uso' },
    { id: 'api', label: 'API' },
    ...(hook.notes.length > 0 ? [{ id: 'why', label: 'Por que assim' }] : []),
  ]

  return (
    <DocLayout toc={toc}>
      <header className="space-y-4">
        <h1 className="font-mono text-3xl font-semibold tracking-tight">{hook.name}</h1>
        <p className="text-lg text-balance text-muted-foreground">{hook.summary}</p>
        {hook.source ? (
          <p className="text-sm text-muted-foreground">
            Fonte: <TypeChip>{hook.source}</TypeChip>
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

      <Section id="code" title="Código">
        <HookCode hook={hook} />
      </Section>

      <Section id="usage" title="Uso">
        <CodeBlock code={hook.usage} lang="tsx" />
      </Section>

      <Section id="api" title="API">
        <CodeBlock code={hook.signature} lang="ts" copyable={false} />
        {hook.parameters?.length ? <FieldsTable rows={hook.parameters} first="Parâmetro" /> : null}
        <Returns returns={hook.returns} />
        {hook.typeAliases?.length ? (
          <div className="space-y-4">
            <p className="text-sm font-medium">Tipos</p>
            {hook.typeAliases.map((alias) => (
              <TypeAlias key={alias.name} alias={alias} />
            ))}
          </div>
        ) : null}
      </Section>

      {hook.notes.length > 0 ? (
        <Section id="why" title="Por que assim">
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
        <div>{prev ? <NeighborLink hook={prev} direction="prev" /> : null}</div>
        <div>{next ? <NeighborLink hook={next} direction="next" /> : null}</div>
      </footer>
    </DocLayout>
  )
}
