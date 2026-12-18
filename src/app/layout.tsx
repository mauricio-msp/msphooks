import '@/app/globals.css'

import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import type { CSSProperties, ReactNode } from 'react'
import { AppSidebar, type NavGroup } from '@/components/app-sidebar'
import { GitHubLink } from '@/components/github-link'
import { SearchDialog } from '@/components/search/search-dialog'
import { SidebarToggle } from '@/components/sidebar-toggle'
import { SiteFooter } from '@/components/site-footer'
import { ThemeProvider } from '@/components/theme/theme-provider'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import {
  AUTHOR,
  GA_ID,
  GOOGLE_SITE_VERIFICATION,
  pageMetadata,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site'
import { hookGroups } from '@/registry'

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const HOME_TITLE = `${SITE_NAME} · Hooks React para copiar e colar`

export const metadata: Metadata = {
  ...pageMetadata({ title: HOME_TITLE, description: SITE_DESCRIPTION, path: '/' }),
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  authors: [AUTHOR],
  creator: AUTHOR.name,
  keywords: [
    'react hooks',
    'hooks react',
    'typescript',
    'useSyncExternalStore',
    'next.js',
    'custom hooks',
    'copiar e colar',
  ],
  robots: { index: true, follow: true },
  verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
}

const navGroups: NavGroup[] = hookGroups.map((group) => ({
  category: group.category,
  label: group.label,
  hooks: group.hooks.map((hook) => ({ id: hook.id, name: hook.name })),
}))

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} scroll-smooth`}
    >
      <body>
        <ThemeProvider>
          <SidebarProvider
            style={
              { '--sidebar-width': '17rem', '--sidebar-width-mobile': '18rem' } as CSSProperties
            }
          >
            <AppSidebar groups={navGroups} />
            <SidebarInset>
              <header
                className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4"
                style={{ viewTransitionName: 'site-header' }}
              >
                <SidebarToggle className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4" />
                <SearchDialog className="ml-auto" />
                <GitHubLink />
                <ThemeToggle />
              </header>
              <main className="min-w-0 flex-1">{children}</main>
              <SiteFooter />
            </SidebarInset>
          </SidebarProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  )
}
