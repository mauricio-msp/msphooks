'use client'

import { createContext, type ReactNode, useContext } from 'react'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE)

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>
}

export const useLocale = () => useContext(LocaleContext)

export const useMessages = () => messages[useLocale()]

export const useCopy = <T,>(copy: Record<Locale, T>) => copy[useLocale()]
