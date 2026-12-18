import { RichText } from '@/components/rich-text'

export function DemoNote({ text }: { text: string }) {
  return (
    <p className="text-sm text-muted-foreground">
      <RichText text={text} codeClassName="font-mono" />
    </p>
  )
}
