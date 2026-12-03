import { OG_SIZE, renderOg } from '@/lib/og'

export const alt = '@msp/hooks: hooks React para copiar e colar'
export const size = OG_SIZE
export const contentType = 'image/png'
export const dynamic = 'force-static'

export default function OgImage() {
  return renderOg({
    title: 'Hooks React para copiar e colar',
    subtitle: 'TypeScript, SSR e testes. Sem pacote: o arquivo é seu.',
  })
}
