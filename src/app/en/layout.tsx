import type { ReactNode } from 'react'
import { SiteDocument } from '@/components/site-document'
import { siteMetadata } from '@/lib/site'

export const metadata = siteMetadata('en')

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>
}
