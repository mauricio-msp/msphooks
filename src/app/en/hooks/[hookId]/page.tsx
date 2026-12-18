import { hookMetadata, HookPage, type HookPageProps } from '@/components/pages/hook-page'
import { hooks } from '@/registry'

export const dynamicParams = false

export const generateStaticParams = () => hooks.map((hook) => ({ hookId: hook.id }))

export const generateMetadata = ({ params }: HookPageProps) => hookMetadata('en', params)

export default function Hook({ params }: HookPageProps) {
  return <HookPage locale="en" params={params} />
}
