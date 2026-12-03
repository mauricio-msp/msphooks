import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import type { TocItem } from '@/components/table-of-contents'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Concepts',
  description: 'Por que os hooks que leem do navegador são feitos sobre useSyncExternalStore.',
  path: '/concepts/',
  type: 'article',
})

const TOC: TocItem[] = [
  { id: 'problema', label: 'O problema' },
  { id: 'contrato', label: 'O contrato' },
  { id: 'duas-formas', label: 'Duas formas de fonte' },
  { id: 'principios', label: 'Princípios' },
]

const WRONG_EXAMPLE = `// O padrão comum, e por que ele falha
function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener("online", update)
    window.addEventListener("offline", update)
    return () => {
      window.removeEventListener("online", update)
      window.removeEventListener("offline", update)
    }
  }, [])

  return online
}`

const CONTRACT_EXAMPLE = `const value = useSyncExternalStore(
  subscribe,         // (onChange) => unsubscribe: assina a fonte
  getSnapshot,       // () => valor atual no cliente
  getServerSnapshot, // () => valor no servidor e na hidratação
)`

const RIGHT_EXAMPLE = `function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange)
  window.addEventListener("offline", onChange)
  return () => {
    window.removeEventListener("online", onChange)
    window.removeEventListener("offline", onChange)
  }
}

export function useOnline() {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine, // getSnapshot
    () => true,             // getServerSnapshot (otimista)
  )
}`

const PRINCIPLES: [string, string][] = [
  [
    'Snapshot primitivo ou referência estável',
    'getSnapshot é comparado com Object.is. Devolver um objeto novo a cada chamada causa loop infinito de render. Use uma chamada por valor primitivo e monte o objeto com useMemo, ou guarde o objeto em cache.',
  ],
  [
    'subscribe com identidade estável',
    'Quando subscribe depende de um argumento (a query, a URL), memorize com useCallback. Uma função nova a cada render faz o React cancelar e refazer a assinatura o tempo todo.',
  ],
  [
    'Sempre getServerSnapshot',
    'No servidor não existe window nem navigator. Cada hook escolhe um valor honesto para esse momento: useOnline assume true, useMediaQuery usa o defaultValue que você passar.',
  ],
  [
    'Nada de suporte calculado no carregamento do módulo',
    'Testar a API no topo do arquivo dá false no servidor e true no cliente, e a hidratação diverge. Esse tipo de leitura também passa pelo store.',
  ],
  [
    'Mensagens são eventos, não estado',
    'Para fluxos como WebSocket, várias mensagens no mesmo tick viram um único render. Quem não pode perder nenhuma usa um callback como onMessage.',
  ],
]

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 font-semibold text-2xl tracking-tight">
      {children}
    </h2>
  )
}

function Prose({ children }: { children: ReactNode }) {
  return <p className="leading-relaxed text-muted-foreground">{children}</p>
}

function C({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.9em] text-foreground">{children}</code>
}

export default function Concepts() {
  return (
    <DocLayout toc={TOC}>
      <header className="space-y-4">
        <h1 className="font-semibold text-4xl tracking-tight">Concepts</h1>
        <p className="text-balance text-lg text-muted-foreground">
          Por que os hooks que leem do navegador são feitos sobre <C>useSyncExternalStore</C>, o
          contrato que o React criou para ler de fontes externas.
        </p>
      </header>

      <section className="space-y-4">
        <H2 id="problema">O problema com useState e useEffect</H2>
        <Prose>
          A maioria dos hooks que leem do navegador segue o mesmo molde: <C>useState</C> com um
          valor inicial e um <C>useEffect</C> que assina eventos e chama o setter. Funciona quase
          sempre, e o problema está no quase.
        </Prose>
        <CodeBlock code={WRONG_EXAMPLE} lang="tsx" />
        <Prose>
          São três falhas. <strong className="text-foreground">Tearing</strong>: partes da árvore
          podem renderizar com valores diferentes da mesma fonte no mesmo commit.{' '}
          <strong className="text-foreground">Janela de inconsistência</strong>: entre o valor
          inicial e a leitura feita no effect, a UI pode mostrar algo desatualizado.{' '}
          <strong className="text-foreground">SSR quebrado</strong>: no servidor não existe{' '}
          <C>navigator</C>, <C>window</C> nem <C>matchMedia</C>.
        </Prose>
      </section>

      <section className="space-y-4">
        <H2 id="contrato">O contrato de useSyncExternalStore</H2>
        <Prose>
          Você descreve a fonte com três funções e o React cuida do resto, inclusive da consistência
          com renderização concorrente.
        </Prose>
        <CodeBlock code={CONTRACT_EXAMPLE} lang="ts" copyable={false} />
        <Prose>
          O mesmo <C>useOnline</C>, agora correto: uma assinatura, leitura síncrona do valor real e
          um valor definido para o servidor.
        </Prose>
        <CodeBlock code={RIGHT_EXAMPLE} lang="tsx" />
      </section>

      <section className="space-y-4">
        <H2 id="duas-formas">Duas formas de fonte</H2>
        <Prose>
          O <C>getSnapshot</C> precisa ler o valor de forma síncrona. Isso separa as fontes em dois
          formatos de implementação.
        </Prose>
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
          <div className="bg-card p-5">
            <dt className="font-medium">Leitura direta</dt>
            <dd className="mt-1 text-muted-foreground text-sm leading-relaxed">
              A API tem um getter síncrono, então o snapshot lê direto dele: <C>navigator.onLine</C>
              , <C>matchMedia().matches</C>, <C>location.hash</C>, <C>innerWidth</C>.
            </dd>
          </div>
          <div className="bg-card p-5">
            <dt className="font-medium">Store com cache</dt>
            <dd className="mt-1 text-muted-foreground text-sm leading-relaxed">
              O valor só chega por callback ou promise, como em <C>watchPosition</C> e{' '}
              <C>WebSocket</C>. O hook guarda o último valor num pequeno store e devolve a mesma
              referência até ele mudar.
            </dd>
          </div>
        </dl>
      </section>

      <section className="space-y-4">
        <H2 id="principios">Princípios</H2>
        <ol className="divide-y rounded-lg border">
          {PRINCIPLES.map(([title, body], index) => (
            <li key={title} className="flex gap-4 p-5">
              <span className="font-mono text-primary text-sm tabular-nums">{index + 1}</span>
              <div>
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-muted-foreground text-sm leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </DocLayout>
  )
}
