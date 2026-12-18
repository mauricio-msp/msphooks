/** Domain grouping for the sidebar / listing. */
export type HookCategory = 'layout' | 'browser' | 'storage' | 'state' | 'timing' | 'events'

export interface HookNote {
  title: string
  body: string
}

/** A single parameter row in the API table. Descriptions support `inline code`. */
export interface HookParam {
  name: string
  type: string
  description: string
  optional?: boolean
  defaultValue?: string
}

export interface HookReturn {
  type: string
  description: string
}

/** A field of an options/return object type, the "Type declaration" table. */
export interface HookTypeField {
  name: string
  type: string
  description: string
  optional?: boolean
  defaultValue?: string
}

/** A named object type referenced by the signature (e.g. UseMediaQueryOptions). */
export interface HookTypeAlias {
  name: string
  description: string
  fields: HookTypeField[]
}

export interface HookMeta {
  /** URL slug and feature folder name, e.g. `use-online`. */
  id: string
  /** Public name, e.g. `useOnline`. */
  name: string
  /** The external source it syncs with, e.g. `navigator.onLine`. Omitted for
   *  pure/derived hooks that don't read an external source. */
  source?: string
  category: HookCategory
  /** One-line summary for cards and the sidebar. */
  summary: string
  /** Senior-dev explanation, paragraph by paragraph. Supports `inline code`. */
  description: string[]
  /** Typed signature, shown verbatim. */
  signature: string
  /** Parameters, in order, for the API table. */
  parameters?: HookParam[]
  /** What the hook returns. */
  returns: HookReturn
  /** Object types referenced by the signature. */
  typeAliases?: HookTypeAlias[]
  /** A realistic, copy-pasteable usage example. */
  usage: string
  /** Sibling hooks (by id) this one imports. */
  dependencies: string[]
  /** "Por que assim", the teaching notes. */
  notes: HookNote[]
}

export interface HookText {
  summary: string
  description: string[]
  parameters?: Record<string, string>
  returns: string
  typeAliases?: Record<string, { description: string; fields: Record<string, string> }>
  usage?: string
  notes: HookNote[]
}

export interface HookGroup {
  category: HookCategory
  label: string
  description: string
  hooks: HookMeta[]
}
