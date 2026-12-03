export const CONCEPT_SECTIONS = [
  { id: 'problema', label: 'O problema', title: 'O problema com useState e useEffect' },
  { id: 'contrato', label: 'O contrato', title: 'O contrato de useSyncExternalStore' },
  { id: 'duas-formas', label: 'Duas formas de fonte', title: 'Duas formas de fonte' },
  { id: 'principios', label: 'Princípios', title: 'Princípios' },
] as const

export type ConceptSectionId = (typeof CONCEPT_SECTIONS)[number]['id']

export function conceptSection(id: ConceptSectionId) {
  return CONCEPT_SECTIONS.find((section) => section.id === id)!
}
