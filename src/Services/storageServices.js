const SAVED_KEY = "fixit-saved-solutions";
const CONVERSATIONS_KEY = "fixit-conversations";

function read() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY)) ?? [];
  } catch {
    return [];
  }
}

function write(items) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(items));
  } catch {}
}

export function getSavedSolutions() {
  return read();
}

export function isSaved(id) {
  return read().some((item) => item.id === id);
}

export function toggleSaved(item) {
  const items = read();
  const exists = items.some((i) => i.id === item.id);
  const next = exists
    ? items.filter((i) => i.id !== item.id)
    : [{ ...item, savedAt: Date.now() }, ...items];
  write(next);
  return !exists;
}

export function removeSaved(id) {
  write(read().filter((item) => item.id !== id));
}

export function loadConversations() {
  try {
    const data = JSON.parse(localStorage.getItem(CONVERSATIONS_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function saveConversations(conversations) {
  const clean = conversations
    .filter((c) => c.messages.length > 0)
    .map((c) => ({
      ...c,
      messages: c.messages.map((m) => ({
        ...m,
        image: m.image ? { name: m.image.name } : null,
      })),
    }));

  try {
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(clean));
  } catch {}
}
export function clearAllData() {
  try {
    localStorage.removeItem(SAVED_KEY);
    localStorage.removeItem(CONVERSATIONS_KEY);
  } catch {}
}
