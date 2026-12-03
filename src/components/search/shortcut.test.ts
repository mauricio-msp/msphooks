import { isEditableTarget, isSearchShortcut } from '@/components/search/shortcut'

function key(init: KeyboardEventInit, target: EventTarget = document.body) {
  const event = new KeyboardEvent('keydown', init)
  Object.defineProperty(event, 'target', { value: target })
  return event
}

describe('isSearchShortcut', () => {
  it('accepts ctrl+k and meta+k', () => {
    expect(isSearchShortcut(key({ key: 'k', ctrlKey: true }))).toBe(true)
    expect(isSearchShortcut(key({ key: 'k', metaKey: true }))).toBe(true)
    expect(isSearchShortcut(key({ key: 'K', ctrlKey: true }))).toBe(true)
  })

  it('accepts slash outside editable fields', () => {
    expect(isSearchShortcut(key({ key: '/' }))).toBe(true)
  })

  it('ignores slash inside inputs, textareas and contenteditable', () => {
    const editable = document.createElement('div')
    editable.setAttribute('contenteditable', 'true')

    expect(isSearchShortcut(key({ key: '/' }, document.createElement('input')))).toBe(false)
    expect(isSearchShortcut(key({ key: '/' }, document.createElement('textarea')))).toBe(false)
    expect(isSearchShortcut(key({ key: '/' }, editable))).toBe(false)
  })

  it('ignores slash with modifiers, ctrl+b and a bare k', () => {
    expect(isSearchShortcut(key({ key: '/', ctrlKey: true }))).toBe(false)
    expect(isSearchShortcut(key({ key: 'b', ctrlKey: true }))).toBe(false)
    expect(isSearchShortcut(key({ key: 'k' }))).toBe(false)
  })

  it('ignores key presses during IME composition', () => {
    expect(isSearchShortcut(key({ key: 'k', ctrlKey: true, isComposing: true }))).toBe(false)
  })
})

describe('isSearchShortcut edge cases', () => {
  it('ignores auto-repeat while the keys are held', () => {
    expect(isSearchShortcut(key({ key: 'k', ctrlKey: true, repeat: true }))).toBe(false)
  })

  it('does not throw on keydown events without a key (Chrome autofill)', () => {
    const event = key({})
    Object.defineProperty(event, 'key', { value: undefined })
    expect(isSearchShortcut(event)).toBe(false)
  })
})

describe('isEditableTarget', () => {
  it('detects editable elements', () => {
    expect(isEditableTarget(document.createElement('input'))).toBe(true)
    expect(isEditableTarget(document.createElement('button'))).toBe(false)
    expect(isEditableTarget(null)).toBe(false)
  })
})
