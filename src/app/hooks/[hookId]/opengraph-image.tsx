import { OG_SIZE, renderOg } from '@/lib/og'
import { getHook, hooks } from '@/registry'

export const alt = '@msp/hooks'
export const size = OG_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return hooks.map((hook) => ({ hookId: hook.id }))
}

export default async function OgImage({ params }: { params: Promise<{ hookId: string }> }) {
  const hook = getHook((await params).hookId)

  return renderOg({
    title: hook?.name ?? '@msp/hooks',
    subtitle: hook?.summary ?? 'Hooks React para copiar e colar',
  })
}
