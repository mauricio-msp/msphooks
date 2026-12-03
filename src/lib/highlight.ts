import 'server-only'
import { createCssVariablesTheme, createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import bashLang from 'shiki/langs/bash.mjs'
import tsxLang from 'shiki/langs/tsx.mjs'
import tsLang from 'shiki/langs/typescript.mjs'

// Highlighting runs once, at build time, on the server. Tokens are colored with
// CSS variables (see globals.css), so the palette and the light/dark switch are
// pure CSS and no highlighter ships to the browser.
const theme = createCssVariablesTheme({ name: 'msp', variablePrefix: '--shiki-', fontStyle: true })

let highlighter: Promise<HighlighterCore> | null = null

export type CodeLang = 'ts' | 'tsx' | 'bash'

export async function highlight(code: string, lang: CodeLang): Promise<string> {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [tsLang, tsxLang, bashLang],
    engine: createJavaScriptRegexEngine(),
  })

  return (await highlighter).codeToHtml(code, { lang, theme: 'msp' })
}
