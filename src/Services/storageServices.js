const KEY = 'fixed-saved-solutions'
const CONVERSATIONS_KEY = 'fixit-conversations'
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
export function localCoversations(){
   try {
    const data = JSON.parse(localStorage.getItem(CONVERSATIONS_KEY))
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}
export function savedConversations(conversations){
   const clean = conversations
    .filter((c) => c.messages.length > 0)
    .map((c) => ({
      ...c,
      messages: c.messages.map((m) => ({
        ...m,
        image: m.image ? { name: m.image.name } : null,
      })),
    }))

  try {
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(clean))
  } catch {
  }
}