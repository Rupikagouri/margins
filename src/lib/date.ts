export const pad = (n: number) => String(n).padStart(2, '0')

export const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const fromKey = (k: string) => {
  const [y, m, d] = k.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const addDays = (k: string, n: number) => {
  const d = fromKey(k)
  d.setDate(d.getDate() + n)
  return toKey(d)
}

export const todayKey = () => toKey(new Date())
export const tomorrowKey = () => addDays(todayKey(), 1)

export const weekStart = (k: string) => {
  const d = fromKey(k)
  const day = (d.getDay() + 6) % 7 // Monday = 0
  d.setDate(d.getDate() - day)
  return toKey(d)
}

export const weekDays = (start: string) => Array.from({ length: 7 }, (_, i) => addDays(start, i))

export const daysBetween = (a: string, b: string) =>
  Math.round((fromKey(b).getTime() - fromKey(a).getTime()) / 86_400_000)

const fmt = (k: string, o: Intl.DateTimeFormatOptions) => fromKey(k).toLocaleDateString(undefined, o)

export const longDate = (k: string) => fmt(k, { weekday: 'long', month: 'long', day: 'numeric' })
export const shortDate = (k: string) => fmt(k, { month: 'short', day: 'numeric' })
export const weekdayShort = (k: string) => fmt(k, { weekday: 'short' })
export const weekdayLetter = (k: string) => fmt(k, { weekday: 'narrow' })

export const relativeDay = (k: string) => {
  const diff = daysBetween(todayKey(), k)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  return fmt(k, { weekday: 'long' })
}

export const greeting = () => {
  const h = new Date().getHours()
  if (h < 5) return 'Still up'
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}
