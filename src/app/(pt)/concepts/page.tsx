import { conceptsMetadata, ConceptsPage } from '@/components/pages/concepts-page'

export const metadata = conceptsMetadata('pt')

export default function Concepts() {
  return <ConceptsPage locale="pt" />
}
