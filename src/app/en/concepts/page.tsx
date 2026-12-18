import { conceptsMetadata, ConceptsPage } from '@/components/pages/concepts-page'

export const metadata = conceptsMetadata('en')

export default function Concepts() {
  return <ConceptsPage locale="en" />
}
