import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Briefcase, GraduationCap, Info, Loader2 } from 'lucide-react'
import { useApp } from '../lib/store'
import type { Role } from '../lib/types'

function ArchSun() {
  return (
    <motion.svg className="arch-sun" width="68" height="68" viewBox="0 0 68 68" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
      <circle cx="34" cy="34" r="32" fill="var(--panel)" stroke="var(--panel-border)" />
      <g stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M34 6v6" transform={`rotate(${i * 30} 34 34)`} />)}
      </g>
      <motion.circle cx="34" cy="34" r="12" fill="var(--accent)" animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 4 }} />
    </motion.svg>
  )
}

export function Auth({ mode }: { mode: 'login' | 'signup' }) {
  const { user, signIn, signUp, mode: backendMode } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>('student')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirm, setConfirm] = useState(false)

  const from = (location.state as { from?: string } | null)?.from ?? '/app'
  if (user) return <Navigate to={from} replace />

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (password.length < 6) return setError('Use at least 6 characters for your password.')
    setBusy(true)
    try {
      if (mode === 'signup') {
        const r = await signUp(email, password, name.trim() || email.split('@')[0], role)
        if (r.needsConfirmation) setConfirm(true)
        else navigate('/app', { replace: true })
      } else {
        await signIn(email, password)
        navigate(from, { replace: true })
      }
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-wrap">
      <motion.div className="arch" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        <ArchSun />
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <Link to="/" className="eyebrow">Margins</Link>
          <h1 className="display" style={{ fontSize: 36, marginTop: 8 }}>{mode === 'signup' ? 'Begin a new page' : 'Welcome back'}</h1>
          <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>
            {mode === 'signup' ? 'Create your account in under a minute.' : 'Log in to pick up where you left off.'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {confirm ? (
            <motion.div key="confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
              <p className="hand" style={{ fontSize: 26, margin: 0 }}>Check your inbox ✉</p>
              <p className="muted" style={{ fontSize: 14 }}>We sent a confirmation link to <b>{email}</b>. Open it, then log in.</p>
              <Link to="/login" className="btn" style={{ marginTop: 10 }}>Go to log in</Link>
            </motion.div>
          ) : (
            <motion.form key="form" className="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {mode === 'signup' && (
                <>
                  <label className="field">Your name
                    <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="What should we call you?" autoComplete="name" />
                  </label>
                  <div className="field">I’m planning as a…
                    <div className="role-pick">
                      {([['student', 'Student', 'Classes, exams, projects', GraduationCap], ['professional', 'Working person', 'Work, career, growth', Briefcase]] as const).map(([r, title, sub, Icon]) => (
                        <button type="button" key={r} className={role === r ? 'on' : ''} onClick={() => setRole(r)} aria-pressed={role === r}>
                          <Icon size={18} color="var(--accent)" />
                          <b>{title}</b><span>{sub}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
              <label className="field">Email
                <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
              </label>
              <label className="field">Password
                <input className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />
              </label>
              {error && <div className="error" role="alert">{error}</div>}
              <button className="btn accent" style={{ height: 50, marginTop: 4 }} disabled={busy}>
                {busy ? <Loader2 size={18} className="spin" /> : mode === 'signup' ? 'Create account' : 'Log in'}
              </button>
              <p className="muted" style={{ textAlign: 'center', fontSize: 13.5, margin: '4px 0 0' }}>
                {mode === 'signup' ? <>Already have an account? <Link to="/login" style={{ color: 'var(--ink)', fontWeight: 700 }}>Log in</Link></>
                  : <>New here? <Link to="/signup" style={{ color: 'var(--ink)', fontWeight: 700 }}>Create an account</Link></>}
              </p>
              {backendMode === 'local' && (
                <p className="row muted" style={{ fontSize: 12, gap: 6, justifyContent: 'center', margin: 0 }}>
                  <Info size={13} /> Accounts are saved in this browser for now.
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
