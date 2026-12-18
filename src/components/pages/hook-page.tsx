import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HookDoc } from '@/components/hook-doc/hook-doc'
import { languageTags, localize, type Locale } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'
import { AUTHOR, jsonLd, pageMetadata, REPO_URL, SITE_NAME, SITE_URL } from '@/lib/site'
import { getHook } from '@/registry'

export interface HookPageProps {
  params: Promise<{ hookId: string }>
}

export async function hookMetadata(
  locale: Locale,
  params: HookPageProps['params'],
): Promise<Metadata> {
  const hook = getHook((await params).hookId, locale)
  if (!hook) return {}

  return pageMetadata({
    locale,
    title: `${hook.name}: ${messages[locale].hook.headline}`,
    description: hook.summary,
    path: `/hooks/${hook.id}/`,
    type: 'article',
    image: `/hooks/${hook.id}/opengraph-image`,
  })
}

export async function HookPage({ locale, params }: HookPageProps & { locale: Locale }) {
  const hook = getHook((await params).hookId, locale)
  if (!hook) notFound()

  const data = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${hook.name}: ${messages[locale].hook.headline}`,
    description: hook.summary,
    url: `${SITE_URL}${localize(`/hooks/${hook.id}/`, locale)}`,
    inLanguage: languageTags[locale],
    author: { '@type': 'Person', ...AUTHOR },
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}${localize('/', locale)}` },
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
      <HookDoc key={hook.id} hook={hook} locale={locale} />
    </>
  )
}
