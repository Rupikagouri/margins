import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { backend } from './backend'
import { applyTheme, getTheme, type Theme } from './themes'
import type { AppData, DataKey, Role, Task, User } from './types'
import { todayKey, tomorrowKey } from './date'
import { uid } from './util'

const guessTheme = () => {
  try { return localStorage.getItem('margins.theme') || 'meadow' } catch { return 'meadow' }
}

const blank = (user: User): AppData => {
  const today = todayKey()
  const mk = (text: string, key: string, order: number, extra: Partial<Task> = {}): Task => ({
    id: uid(), text, done: false, scope: 'day', key, tag: null, starred: false, order, ...extra,
  })
  return {
    tasks: [
      mk('Tick this box when it’s done', today, 0, { tag: 0 }),
      mk('Drag the handle to reorder me', today, 1),
      mk('Add a sticker from the toolbar above', today, 2, { tag: 2 }),
      mk('Star the one thing that matters most', today, 3, { starred: true }),
      mk('Plan tomorrow before bed', tomorrowKey(), 0, { tag: 1 }),
    ],
    goals: [],
    plans: [],
    roadmaps: {},
    stickers: {
      [`day:${today}`]: [
        { id: uid(), kind: 'cloud', x: 0.86, y: 0.1, rot: -8, scale: 1 },
        { id: uid(), kind: 'sprout', x: 0.9, y: 0.78, rot: 6, scale: 0.9 },
      ],
    },
    notes: {},
    prefs: { theme: guessTheme(), grid: 'graph', stickers: true, name: user.name, role: user.role },
  }
}

interface Ctx {
  user: User | null
  ready: boolean
  data: AppData | null
  mode: 'cloud' | 'local'
  syncError: string | null
  signUp: (email: string, password: string, name: string, role: Role) => Promise<{ needsConfirmation: boolean }>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  update: <K extends DataKey>(key: K, fn: (prev: AppData[K]) => AppData[K]) => void
  theme: Theme
  setTheme: (id: string) => void
}

const AppCtx = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [data, setData] = useState<AppData | null>(null)
  const [ready, setReady] = useState(false)
  const [syncError, setSyncError] = useState<string | null>(null)
  const [guestTheme, setGuestTheme] = useState(() => {
    try { return localStorage.getItem('margins.theme') || 'meadow' } catch { return 'meadow' }
  })
  const timers = useRef<Partial<Record<DataKey, number>>>({})
  const latest = useRef<AppData | null>(null)

  const hydrate = useCallback(async (u: User | null) => {
    setUser(u)
    if (!u) {
      setData(null)
      latest.current = null
      return
    }
    try {
      const saved = await backend.load(u.id)
      const base = blank(u)
      const merged: AppData = { ...base, ...saved, prefs: { ...base.prefs, ...saved.prefs } }
      if (!saved.prefs) Object.entries(merged).forEach(([k, v]) => backend.save(u.id, k as DataKey, v))
      latest.current = merged
      setData(merged)
    } catch (e) {
      setSyncError((e as Error).message)
      setData(blank(u))
    }
  }, [])

  useEffect(() => {
    backend.current().then(hydrate).finally(() => setReady(true))
  }, [hydrate])

  const theme = getTheme(data?.prefs.theme ?? guestTheme)
  useEffect(() => applyTheme(theme), [theme])

  const update = useCallback<Ctx['update']>((key, fn) => {
    setData((prev) => {
      if (!prev) return prev
      const next = { ...prev, [key]: fn(prev[key]) }
      latest.current = next
      return next
    })
    const u = user
    if (!u) return
    window.clearTimeout(timers.current[key])
    timers.current[key] = window.setTimeout(() => {
      if (!latest.current) return
      backend
        .save(u.id, key, latest.current[key])
        .then(() => setSyncError(null))
        .catch((e) => setSyncError((e as Error).message))
      if (key === 'prefs') {
        const { name, role } = latest.current.prefs
        if (name !== u.name || role !== u.role) backend.updateProfile(u, { name, role }).catch(() => {})
      }
    }, 450)
  }, [user])

  const value = useMemo<Ctx>(() => ({
    user, data, ready, syncError, mode: backend.mode, update, theme,
    setTheme(id) {
      if (data) update('prefs', (p) => ({ ...p, theme: id }))
      else setGuestTheme(id)
    },
    async signUp(email, password, name, role) {
      const r = await backend.signUp(email, password, name, role)
      if (r.user) await hydrate(r.user)
      return { needsConfirmation: r.needsConfirmation }
    },
    async signIn(email, password) {
      await hydrate(await backend.signIn(email, password))
    },
    async signOut() {
      await backend.signOut()
      await hydrate(null)
    },
  }), [user, data, ready, syncError, update, hydrate, theme])

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export function useApp() {
  const ctx = useContext(AppCtx)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}

/** For pages inside the authenticated shell, where data is guaranteed. */
export function useData() {
  const { data, update, user } = useApp()
  if (!data || !user) throw new Error('useData used without a signed-in user')
  return { data, update, user }
}

export function useTasks() {
  const { data, update } = useData()
  const listFor = (scope: Task['scope'], key: string) =>
    data.tasks.filter((t) => t.scope === scope && t.key === key).sort((a, b) => a.order - b.order)

  return {
    listFor,
    add(scope: Task['scope'], key: string, text: string, tag: number | null = null) {
      const order = Math.max(-1, ...listFor(scope, key).map((t) => t.order)) + 1
      update('tasks', (ts) => [...ts, { id: uid(), text, done: false, scope, key, tag, starred: false, order }])
    },
    patch(id: string, patch: Partial<Task>) {
      update('tasks', (ts) => ts.map((t) => (t.id === id ? { ...t, ...patch } : t)))
    },
    toggle(id: string) {
      update('tasks', (ts) =>
        ts.map((t) => (t.id === id ? { ...t, done: !t.done, doneAt: !t.done ? new Date().toISOString() : undefined } : t)),
      )
    },
    remove(id: string) {
      update('tasks', (ts) => ts.filter((t) => t.id !== id))
    },
    reorder(ordered: Task[]) {
      const pos = new Map(ordered.map((t, i) => [t.id, i]))
      update('tasks', (ts) => ts.map((t) => (pos.has(t.id) ? { ...t, order: pos.get(t.id)! } : t)))
    },
    move(id: string, scope: Task['scope'], key: string) {
      const order = Math.max(-1, ...listFor(scope, key).map((t) => t.order)) + 1
      update('tasks', (ts) => ts.map((t) => (t.id === id ? { ...t, scope, key, order } : t)))
    },
  }
}
