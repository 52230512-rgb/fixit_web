import en from '../Translations/en.json'
import ar from '../Translations/ar.json'

const COMMANDS = {
  always: 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 5',
  app: "Get-WinEvent -FilterHashtable @{LogName='Application'; Level=2} -MaxEvents 5",
  change: 'Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5',
}

const dictionaries = { en, ar }
const alreadyFailed = new Set()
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
    if (last.text?.includes('/fail') && !alreadyFailed.has(last.id)) {
    alreadyFailed.add(last.id)
    throw new Error('Demo failure')
  }
  const botHasSpoken = messages.some((m) => m.role === 'bot')

  if (!botHasSpoken) {
    return {
      type: 'question',
      text: `${d.botIntro}\n\n${d.botQuestion}`,
      options: OPTIONS.map((o) => ({ id: o.id, text: d[o.key] })),
    }
  }

  if (last.answerId) {
    const id = last.answerId
    return {  type: 'solution',
      text: d[`sol_${id}_cause`],
      solution: {
        cause: d[`sol_${id}_cause`],
        steps: [1, 2, 3].map((n) => d[`sol_${id}_s${n}`]),
        cmd: COMMANDS[id],
        extra: d[`sol_${id}_extra`],
      },
   }
  }

  return { type: 'text', text: d.demoReply }
}