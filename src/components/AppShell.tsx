import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Navigate, useLocation, useNavigate, useOutlet } from 'react-router-dom'
import {
  Briefcase, CalendarDays, Cloud, GraduationCap, HardDrive, LayoutGrid, Map, Palette, Plus, Settings2, Sun, Sunrise, Target,
} from 'lucide-react'
import { useApp, useTasks } from '../lib/store'
import { THEMES } from '../lib/themes'
import { todayKey } from '../lib/date'
import { Logo } from './Logo'
import { toast } from './ui'

const nav = (student: boolean) => [
  { to: '/app', label: 'Dashboard', short: 'Home', icon: LayoutGrid, end: true },
  { to: '/app/today', label: 'Today', short: 'Today', icon: Sun },
  { to: '/app/tomorrow', label: 'Tomorrow', short: 'Next', icon: Sunrise },
  { to: '/app/week', label: 'This week', short: 'Week', icon: CalendarDays },
  { to: '/app/goals', label: 'Long-term goals', short: 'Goals', icon: Target },
  { to: '/app/plans', label: student ? 'Study plans' : 'Work plans', short: 'Plans', icon: student ? GraduationCap : Briefcase },
  { to: '/app/roadmaps', label: 'Roadmaps & sources', short: 'Paths', icon: Map },
]

const TITLES: Record<string, string> = {
  '': 'Dashboard', today: 'Today', tomorrow: 'Tomorrow', day: 'Day', week: 'This week', goals: 'Goals',
  plans: 'Plans', roadmaps: 'Roadmaps', settings: 'Settings',
}

export function AppShell() {
  const { user, data, ready } = useApp()
  const location = useLocation()
  const outlet = useOutlet()

  if (!ready) return null
  if (!user || !data) return <Navigate to="/login" replace state={{ from: location.pathname }} />

  const student = data.prefs.role === 'student'
  const items = nav(student)
  const section = location.pathname.split('/')[2] ?? ''
  const initials = data.prefs.name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'M'

  return (
    <div className="shell">
      <div className="frame">
        <aside className="rail">
          <Link to="/" className="logo" aria-label="Margins home"><Logo /></Link>
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => `rail-link ${isActive ? 'active' : ''}`} aria-label={it.label}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="rail-pill" className="rail-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <it.icon />
                  <span className="rail-tip">{it.label}</span>
                </>
              )}
            </NavLink>
          ))}
          <div className="rail-spacer" />
          <NavLink to="/app/settings" className={({ isActive }) => `rail-link ${isActive ? 'active' : ''}`} aria-label="Settings">
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="rail-pill" className="rail-pill" />}
                <Settings2 />
                <span className="rail-tip">Settings & themes</span>
              </>
            )}
          </NavLink>
          <Link to="/app/settings" className="avatar" title={data.prefs.name}>{initials}</Link>
        </aside>

        <main className="main">
          <TopBar title={TITLES[section] ?? 'Margins'} />
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <nav className="mobile-nav">
        {items.filter((i) => i.to !== '/app/tomorrow').map((it) => (
          <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => (isActive ? 'active' : '')}>
            <it.icon />
            {it.short}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

function TopBar({ title }: { title: string }) {
  const { data, update, mode, syncError } = useApp()
  const tasks = useTasks()
  const navigate = useNavigate()
  const [quick, setQuick] = useState('')
  const [themesOpen, setThemesOpen] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="topbar">
      <div className="crumbs grow">
        <span>Margins</span><span>›</span><b>{title}</b>
      </div>
      <form className="search" onSubmit={(e) => {
        e.preventDefault()
        if (!quick.trim()) return
        tasks.add('day', todayKey(), quick.trim())
        setQuick('')
        toast('Added to today ✓')
      }}>
        <Plus size={15} />
        <input ref={input} value={quick} onChange={(e) => setQuick(e.target.value)} placeholder="Quick add to today…" aria-label="Quick add a task to today" />
        <span className="kbd">/</span>
      </form>
      <span className="chip" title={syncError ?? (mode === 'local' ? 'Data is stored in this browser' : 'Synced to your account')}>
        {mode === 'local' ? <HardDrive /> : <Cloud />}
        <span className="hide-sm">{syncError ? 'Sync issue' : mode === 'local' ? 'On this device' : 'Synced'}</span>
      </span>
      <div style={{ position: 'relative' }}>
        <button className={`icon-btn ${themesOpen ? 'on' : ''}`} aria-label="Change theme" onClick={() => setThemesOpen((o) => !o)}>
          <Palette size={18} />
        </button>
        <AnimatePresence>
          {themesOpen && (
            <motion.div className="popover" style={{ right: 0, top: 46, width: 250 }}
              initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Theme</div>
              {THEMES.map((th) => (
                <button key={th.id} className="row" style={{ width: '100%', padding: '7px 8px', borderRadius: 10, background: data?.prefs.theme === th.id ? 'var(--accent-soft)' : undefined }}
                  onClick={() => update('prefs', (p) => ({ ...p, theme: th.id }))}>
                  <span className="swatches" style={{ marginTop: 0 }}>{th.swatch.slice(0, 4).map((c, i) => <i key={i} style={{ background: c, width: 14, height: 14 }} />)}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{th.name}</span>
                </button>
              ))}
              <button className="btn sm ghost" style={{ width: '100%', marginTop: 8 }} onClick={() => { setThemesOpen(false); navigate('/app/settings') }}>
                Grids, stickers & more
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
