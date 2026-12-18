import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { CodeBlock } from '@/components/code-block'
import { DocLayout } from '@/components/doc-layout'
import { RichText } from '@/components/rich-text'
import { conceptsDescription, conceptSections } from '@/lib/concepts'
import type { Locale } from '@/lib/i18n/config'
import { messages } from '@/lib/i18n/messages'
import { pageMetadata } from '@/lib/site'

interface ConceptsCopy {
  intro: string
  wrongComment: string
  problem: [string, string]
  contractComments: [string, string, string]
  contract: [string, string]
  optimistic: string
  sources: string
  kinds: [string, string][]
  principles: [string, string][]
}

const COPY: Record<Locale, ConceptsCopy> = {
  pt: {
    intro:
      'Por que os hooks que leem do navegador são feitos sobre `useSyncExternalStore`, o contrato que o React criou para ler de fontes externas.',
    wrongComment: 'O padrão comum, e por que ele falha',
    problem: [
      'A maioria dos hooks que leem do navegador segue o mesmo molde: `useState` com um valor inicial e um `useEffect` que assina eventos e chama o setter. Funciona quase sempre, e o problema está no quase.',
      'São três falhas. **Tearing**: partes da árvore podem renderizar com valores diferentes da mesma fonte no mesmo commit. **Janela de inconsistência**: entre o valor inicial e a leitura feita no effect, a UI pode mostrar algo desatualizado. **SSR quebrado**: no servidor não existe `navigator`, `window` nem `matchMedia`.',
    ],
    contractComments: [
      'assina a fonte',
      'valor atual no cliente',
      'valor no servidor e na hidratação',
    ],
    contract: [
      'Você descreve a fonte com três funções e o React cuida do resto, inclusive da consistência com renderização concorrente.',
      'O mesmo `useOnline`, agora correto: uma assinatura, leitura síncrona do valor real e um valor definido para o servidor.',
    ],
    optimistic: 'otimista',
    sources:
      'O `getSnapshot` precisa ler o valor de forma síncrona. Isso separa as fontes em dois formatos de implementação.',
    kinds: [
      [
        'Leitura direta',
        'A API tem um getter síncrono, então o snapshot lê direto dele: `navigator.onLine`, `matchMedia().matches`, `location.hash`, `innerWidth`.',
      ],
      [
        'Store com cache',
        'O valor só chega por callback ou promise, como em `watchPosition` e `WebSocket`. O hook guarda o último valor num pequeno store e devolve a mesma referência até ele mudar.',
      ],
    ],
    principles: [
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
    ],
  },
  en: {
    intro:
      'Why the hooks that read from the browser are built on `useSyncExternalStore`, the contract React created to read from external sources.',
    wrongComment: 'The common pattern, and why it fails',
    problem: [
      'Most hooks that read from the browser follow the same shape: a `useState` with an initial value and a `useEffect` that subscribes to events and calls the setter. It almost always works, and the problem is in the almost.',
      'There are three flaws. **Tearing**: parts of the tree can render with different values of the same source in the same commit. **A window of inconsistency**: between the initial value and the read in the effect, the UI can show something outdated. **Broken SSR**: there is no `navigator`, `window` or `matchMedia` on the server.',
    ],
    contractComments: [
      'subscribes to the source',
      'current value on the client',
      'value on the server and during hydration',
    ],
    contract: [
      'You describe the source with three functions and React takes care of the rest, including consistency with concurrent rendering.',
      'The same `useOnline`, now correct: one subscription, a synchronous read of the real value and a defined value for the server.',
    ],
    optimistic: 'optimistic',
    sources:
      '`getSnapshot` has to read the value synchronously. That splits the sources into two kinds of implementation.',
    kinds: [
      [
        'Direct read',
        'The API has a synchronous getter, so the snapshot reads straight from it: `navigator.onLine`, `matchMedia().matches`, `location.hash`, `innerWidth`.',
      ],
      [
        'Cached store',
        'The value only arrives through a callback or a promise, as in `watchPosition` and `WebSocket`. The hook keeps the last value in a small store and returns the same reference until it changes.',
      ],
    ],
    principles: [
      [
        'Primitive snapshot or stable reference',
        'getSnapshot is compared with Object.is. Returning a new object on every call causes an infinite render loop. Use one call per primitive value and build the object with useMemo, or cache the object.',
      ],
      [
        'subscribe with a stable identity',
        'When subscribe depends on an argument (the query, the URL), memoize it with useCallback. A new function on every render makes React cancel and redo the subscription all the time.',
      ],
      [
        'Always getServerSnapshot',
        'There is no window or navigator on the server. Each hook picks an honest value for that moment: useOnline assumes true, useMediaQuery uses the defaultValue you pass.',
      ],
      [
        'No support check when the module loads',
        'Testing the API at the top of the file gives false on the server and true on the client, and hydration diverges. That kind of read goes through the store too.',
      ],
      [
        'Messages are events, not state',
        'In flows such as WebSocket, several messages in the same tick become a single render. If you cannot miss any, use a callback such as onMessage.',
      ],
    ],
  },
}

const wrongExample = ({ wrongComment }: ConceptsCopy) => `// ${wrongComment}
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

const contractExample = ({
  contractComments: [subscribe, client, server],
}: ConceptsCopy) => `const value = useSyncExternalStore(
  subscribe,         // (onChange) => unsubscribe: ${subscribe}
  getSnapshot,       // () => ${client}
  getServerSnapshot, // () => ${server}
)`

const rightExample = ({ optimistic }: ConceptsCopy) => `function subscribe(onChange: () => void) {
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
    () => true,             // getServerSnapshot (${optimistic})
  )
}`

const INLINE_CODE = 'font-mono text-[0.9em] text-foreground'

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-20 text-2xl font-semibold tracking-tight">
      {children}
    </h2>
  )
}

function Prose({ text }: { text: string }) {
  return (
    <p className="leading-relaxed text-muted-foreground">
      <RichText text={text} codeClassName={INLINE_CODE} />
    </p>
  )
}

export const conceptsMetadata = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: messages[locale].nav.concepts,
    description: `${conceptsDescription[locale]}.`,
    path: '/concepts/',
    type: 'article',
  })

export function ConceptsPage({ locale }: { locale: Locale }) {
  const copy = COPY[locale]
  const sections = conceptSections[locale]
  const { problem, contract, sources, principles } = sections

  return (
    <DocLayout toc={Object.values(sections).map(({ id, label }) => ({ id, label }))}>
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">{messages[locale].nav.concepts}</h1>
        <p className="text-lg text-balance text-muted-foreground">
          <RichText text={copy.intro} codeClassName={INLINE_CODE} />
        </p>
      </header>

      <section className="space-y-4">
        <H2 id={problem.id}>{problem.title}</H2>
        <Prose text={copy.problem[0]} />
        <CodeBlock code={wrongExample(copy)} lang="tsx" />
        <Prose text={copy.problem[1]} />
      </section>

      <section className="space-y-4">
        <H2 id={contract.id}>{contract.title}</H2>
        <Prose text={copy.contract[0]} />
        <CodeBlock code={contractExample(copy)} lang="ts" copyable={false} />
        <Prose text={copy.contract[1]} />
        <CodeBlock code={rightExample(copy)} lang="tsx" />
      </section>

      <section className="space-y-4">
        <H2 id={sources.id}>{sources.title}</H2>
        <Prose text={copy.sources} />
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
          {copy.kinds.map(([title, body]) => (
            <div key={title} className="bg-card p-5">
              <dt className="font-medium">{title}</dt>
              <dd className="mt-1 text-sm/relaxed text-muted-foreground">
                <RichText text={body} codeClassName={INLINE_CODE} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-4">
        <H2 id={principles.id}>{principles.title}</H2>
        <ol className="divide-y rounded-lg border">
          {copy.principles.map(([title, body], index) => (
            <li key={title} className="flex gap-4 p-5">
              <span className="font-mono text-sm text-primary tabular-nums">{index + 1}</span>
              <div>
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm/relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </DocLayout>
  )
}
