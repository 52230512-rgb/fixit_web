const KEY = 'fixed-saved-solutions'

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

function write(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
  }
}
export function getSavedSolutions() {
  return read()
}

export function isSaved(id) {
  return read().some((item) => item.id === id)
}

export function toggleSaved(item) {
  const items = read()
  const exists = items.some((i) => i.id === item.id)
  const next = exists
    ? items.filter((i) => i.id !== item.id)
    : [{ ...item, savedAt: Date.now() }, ...items]
  write(next)
  return !exists
}
export function removeSaved(id) {
  write(read().filter((item) => item.id !== id))
}