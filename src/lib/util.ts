export const uid = () =>
  (crypto.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`).slice(0, 12)

export const pct = (done: number, total: number) => (total ? Math.round((done / total) * 100) : 0)

export const progress = (items: { done: boolean }[]) => pct(items.filter((i) => i.done).length, items.length)

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
