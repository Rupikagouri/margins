import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { AppData, DataKey, Role, User } from './types'
import { uid } from './util'

// Two interchangeable backends:
//  - cloud: Supabase auth + a `user_data` table (see supabase/schema.sql)
//  - local: accounts and data kept in this browser's localStorage
// Cloud is used automatically when VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are set.

export interface SignUpResult { user: User | null; needsConfirmation: boolean }

export interface Backend {
  mode: 'cloud' | 'local'
  current(): Promise<User | null>
  signUp(email: string, password: string, name: string, role: Role): Promise<SignUpResult>
  signIn(email: string, password: string): Promise<User>
  signOut(): Promise<void>
  updateProfile(user: User, patch: Partial<Pick<User, 'name' | 'role'>>): Promise<void>
  load(userId: string): Promise<Partial<AppData>>
  save(userId: string, key: DataKey, value: unknown): Promise<void>
}

/* ---------------- local ---------------- */

const LS = {
  get<T>(k: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(k)
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  },
  set(k: string, v: unknown) {
    try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage full or blocked */ }
  },
  del(k: string) {
    try { localStorage.removeItem(k) } catch { /* ignore */ }
  },
}

interface LocalAccount extends User { salt: string; hash: string }

async function hash(password: string, salt: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${password}`))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const strip = ({ salt: _s, hash: _h, ...u }: LocalAccount): User => u

const localBackend: Backend = {
  mode: 'local',
  async current() {
    const id = LS.get<string | null>('margins.session', null)
    const acc = Object.values(LS.get<Record<string, LocalAccount>>('margins.accounts', {})).find((a) => a.id === id)
    return acc ? strip(acc) : null
  },
  async signUp(email, password, name, role) {
    const accounts = LS.get<Record<string, LocalAccount>>('margins.accounts', {})
    const key = email.trim().toLowerCase()
    if (accounts[key]) throw new Error('An account with this email already exists on this device.')
    const salt = uid()
    const acc: LocalAccount = { id: uid(), email: key, name, role, salt, hash: await hash(password, salt) }
    accounts[key] = acc
    LS.set('margins.accounts', accounts)
    LS.set('margins.session', acc.id)
    return { user: strip(acc), needsConfirmation: false }
  },
  async signIn(email, password) {
    const acc = LS.get<Record<string, LocalAccount>>('margins.accounts', {})[email.trim().toLowerCase()]
    if (!acc || (await hash(password, acc.salt)) !== acc.hash) throw new Error('That email and password don’t match.')
    LS.set('margins.session', acc.id)
    return strip(acc)
  },
  async signOut() {
    LS.del('margins.session')
  },
  async updateProfile(user, patch) {
    const accounts = LS.get<Record<string, LocalAccount>>('margins.accounts', {})
    if (accounts[user.email]) Object.assign(accounts[user.email], patch)
    LS.set('margins.accounts', accounts)
  },
  async load(userId) {
    return LS.get<Partial<AppData>>(`margins.data.${userId}`, {})
  },
  async save(userId, key, value) {
    const all = LS.get<Partial<AppData>>(`margins.data.${userId}`, {})
    LS.set(`margins.data.${userId}`, { ...all, [key]: value })
  },
}

/* ---------------- cloud ---------------- */

function cloudBackend(sb: SupabaseClient): Backend {
  const toUser = (u: { id: string; email?: string; user_metadata?: Record<string, unknown> }): User => ({
    id: u.id,
    email: u.email ?? '',
    name: (u.user_metadata?.name as string) || (u.email ?? '').split('@')[0],
    role: (u.user_metadata?.role as Role) || 'student',
  })
  return {
    mode: 'cloud',
    async current() {
      const { data } = await sb.auth.getSession()
      return data.session ? toUser(data.session.user) : null
    },
    async signUp(email, password, name, role) {
      const { data, error } = await sb.auth.signUp({
        email, password,
        options: { data: { name, role }, emailRedirectTo: window.location.origin + import.meta.env.BASE_URL + 'login' },
      })
      if (error) throw error
      return { user: data.session && data.user ? toUser(data.user) : null, needsConfirmation: !data.session }
    },
    async signIn(email, password) {
      const { data, error } = await sb.auth.signInWithPassword({ email, password })
      if (error) throw error
      return toUser(data.user)
    },
    async signOut() {
      await sb.auth.signOut()
    },
    async updateProfile(_user, patch) {
      await sb.auth.updateUser({ data: patch })
    },
    async load(userId) {
      const { data, error } = await sb.from('user_data').select('key, value').eq('user_id', userId)
      if (error) throw error
      return Object.fromEntries((data ?? []).map((r) => [r.key, r.value]))
    },
    async save(userId, key, value) {
      const { error } = await sb
        .from('user_data')
        .upsert({ user_id: userId, key, value, updated_at: new Date().toISOString() })
      if (error) throw error
    },
  }
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const backend: Backend = url && anon ? cloudBackend(createClient(url, anon)) : localBackend
