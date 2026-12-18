import '@/app/globals.css'

import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import type { CSSProperties, ReactNode } from 'react'
import { AppSidebar, type NavGroup } from '@/components/app-sidebar'
import { GitHubLink } from '@/components/github-link'
import { LanguageSwitch } from '@/components/language-switch'
import { LocaleProvider } from '@/components/locale-provider'
import { SearchDialog } from '@/components/search/search-dialog'
import { SidebarToggle } from '@/components/sidebar-toggle'
import { SiteFooter } from '@/components/site-footer'
import { ThemeProvider } from '@/components/theme/theme-provider'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { languageTags, type Locale } from '@/lib/i18n/config'
import { GA_ID } from '@/lib/site'
import { getHookGroups } from '@/registry'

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

const navGroups = (locale: Locale): NavGroup[] =>
  getHookGroups(locale).map((group) => ({
    category: group.category,
    label: group.label,
    hooks: group.hooks.map((hook) => ({ id: hook.id, name: hook.name })),
  }))

export function SiteDocument({
  locale,
  path,
  children,
}: {
  locale: Locale
  path?: string
  children: ReactNode
}) {
  return (
    <html
      lang={languageTags[locale]}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} scroll-smooth`}
    >
      <body>
        <LocaleProvider locale={locale}>
          <ThemeProvider>
            <SidebarProvider
              style={
                { '--sidebar-width': '17rem', '--sidebar-width-mobile': '18rem' } as CSSProperties
              }
            >
              <AppSidebar groups={navGroups(locale)} />
              <SidebarInset>
                <header
                  className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4"
                  style={{ viewTransitionName: 'site-header' }}
                >
                  <SidebarToggle className="-ml-1" />
                  <Separator orientation="vertical" className="mr-2 h-4" />
                  <SearchDialog className="ml-auto" />
                  <GitHubLink locale={locale} />
                  <LanguageSwitch path={path} />
                  <ThemeToggle />
                </header>
                <main className="min-w-0 flex-1">{children}</main>
                <SiteFooter locale={locale} />
              </SidebarInset>
            </SidebarProvider>
          </ThemeProvider>
        </LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  )
}
