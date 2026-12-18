import type { Locale } from '@/lib/i18n/config'

interface ConceptSection {
  id: string
  label: string
  title: string
}

type ConceptKey = 'problem' | 'contract' | 'sources' | 'principles'

export const conceptSections: Record<Locale, Record<ConceptKey, ConceptSection>> = {
  pt: {
    problem: {
      id: 'problema',
      label: 'O problema',
      title: 'O problema com useState e useEffect',
    },
    contract: {
      id: 'contrato',
      label: 'O contrato',
      title: 'O contrato de useSyncExternalStore',
    },
    sources: {
      id: 'duas-formas',
      label: 'Duas formas de fonte',
      title: 'Duas formas de fonte',
    },
    principles: { id: 'principios', label: 'Princípios', title: 'Princípios' },
  },
  en: {
    problem: {
      id: 'problem',
      label: 'The problem',
      title: 'The problem with useState and useEffect',
    },
    contract: {
      id: 'contract',
      label: 'The contract',
      title: 'The contract of useSyncExternalStore',
    },
    sources: {
      id: 'two-kinds',
      label: 'Two kinds of source',
      title: 'Two kinds of source',
    },
    principles: { id: 'principles', label: 'Principles', title: 'Principles' },
  },
}

export const conceptsDescription: Record<Locale, string> = {
  pt: 'Por que os hooks que leem do navegador são feitos sobre useSyncExternalStore',
  en: 'Why the hooks that read from the browser are built on useSyncExternalStore',
}
