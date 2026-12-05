import en from '../Translations/en.json'
import ar from '../Translations/ar.json'

const dictionaries = { en, ar }

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const OPTIONS = [
  { id: 'always', key: 'qAlways' },
  { id: 'app', key: 'qApp' },
  { id: 'change', key: 'qChange' },
]

export async function getReply({ messages, lang }) {
  const d = dictionaries[lang]
  await delay(900)

  const last = messages[messages.length - 1]
  const botHasSpoken = messages.some((m) => m.role === 'bot')

  if (!botHasSpoken) {
    return {
      type: 'question',
      text: `${d.botIntro}\n\n${d.botQuestion}`,
      options: OPTIONS.map((o) => ({ id: o.id, text: d[o.key] })),
    }
  }

  if (last.answerId) {
    return { type: 'text', text: d[`cause_${last.answerId}`] }
  }

  return { type: 'text', text: d.demoReply }
}