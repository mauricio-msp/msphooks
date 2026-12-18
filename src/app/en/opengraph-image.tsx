import { OG_SIZE, renderHomeOg } from '@/lib/og'

export const alt = '@msp/hooks'
export const size = OG_SIZE
export const contentType = 'image/png'
export const dynamic = 'force-static'

export default function OgImage() {
  return renderHomeOg('en')
}
