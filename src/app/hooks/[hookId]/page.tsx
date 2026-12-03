import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HookDoc } from '@/components/hook-doc/hook-doc'
import { AUTHOR, jsonLd, pageMetadata, REPO_URL, SITE_NAME, SITE_URL } from '@/lib/site'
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
  if (!hook) return {}

  return pageMetadata({
    title: `${hook.name}: hook React em TypeScript`,
    description: hook.summary,
    path: `/hooks/${hook.id}/`,
    type: 'article',
    image: `/hooks/${hook.id}/opengraph-image`,
  })
}

export default async function HookPage({ params }: Props) {
  const hook = getHook((await params).hookId)
  if (!hook) notFound()

  const data = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${hook.name}: hook React em TypeScript`,
    description: hook.summary,
    url: `${SITE_URL}/hooks/${hook.id}/`,
    inLanguage: 'pt-BR',
    author: { '@type': 'Person', ...AUTHOR },
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/` },
    about: ['React', 'TypeScript', hook.name],
    proficiencyLevel: 'Intermediate',
    hasPart: {
      '@type': 'SoftwareSourceCode',
      name: hook.name,
      programmingLanguage: 'TypeScript',
      runtimePlatform: 'React 19',
      codeRepository: REPO_URL,
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      <HookDoc key={hook.id} hook={hook} />
    </>
  )
}
