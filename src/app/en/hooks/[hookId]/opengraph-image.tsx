import type { HookPageProps } from '@/components/pages/hook-page'
import { OG_SIZE, renderHookOg } from '@/lib/og'
import { hooks } from '@/registry'

export const alt = '@msp/hooks'
export const size = OG_SIZE
export const contentType = 'image/png'

export const generateStaticParams = () => hooks.map((hook) => ({ hookId: hook.id }))

export default async function OgImage({ params }: HookPageProps) {
  return renderHookOg('en', (await params).hookId)
}
