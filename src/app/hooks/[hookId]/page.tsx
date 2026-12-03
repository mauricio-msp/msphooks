import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HookDoc } from '@/components/hook-doc/hook-doc'
import { getHook, hooks } from '@/registry'

interface Props {
  params: Promise<{ hookId: string }>
}

// Every hook page is generated at build time; unknown ids are a real 404.
export const dynamicParams = false

export function generateStaticParams() {
  return hooks.map((hook) => ({ hookId: hook.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hook = getHook((await params).hookId)
  return hook ? { title: hook.name, description: hook.summary } : {}
}

export default async function HookPage({ params }: Props) {
  const hook = getHook((await params).hookId)
  if (!hook) notFound()

  return <HookDoc hook={hook} />
}
