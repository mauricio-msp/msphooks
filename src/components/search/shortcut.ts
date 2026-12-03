const EDITABLE = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])'

export function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest(EDITABLE) !== null
}

export function isSearchShortcut(event: KeyboardEvent): boolean {
  if (event.isComposing || event.repeat || !event.key) return false

  if (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) return true

  const bare = !event.ctrlKey && !event.metaKey && !event.altKey

  return event.key === '/' && bare && !isEditableTarget(event.target)
}
