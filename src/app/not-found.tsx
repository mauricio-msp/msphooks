import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md space-y-3 px-6 py-24 text-center">
      <h1 className="font-semibold text-2xl">Página não encontrada</h1>
      <p className="text-muted-foreground">
        Esse endereço não existe.{' '}
        <Link href="/" className="font-medium text-primary underline underline-offset-4">
          Voltar para o início
        </Link>
        .
      </p>
    </div>
  )
}
