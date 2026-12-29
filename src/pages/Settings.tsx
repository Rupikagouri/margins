import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Briefcase, Cloud, Download, GraduationCap, HardDrive, LogOut } from 'lucide-react'
import { useApp, useData } from '../lib/store'
import { GRIDS } from '../lib/themes'
import { ThemeCards } from '../components/ThemeCards'
import { StickerArt, STICKERS } from '../components/Stickers'
import { Segmented, toast } from '../components/ui'

export function Settings() {
  const { data, update, user } = useData()
  const { mode, signOut } = useApp()
  const navigate = useNavigate()
  const prefs = data.prefs
  const setPrefs = (patch: Partial<typeof prefs>) => update('prefs', (p) => ({ ...p, ...patch }))
  const stickerCount = Object.values(data.stickers).reduce((n, l) => n + l.length, 0)

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `margins-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">Make it yours</span>
          <h1 className="display">Settings</h1>
          <p>Choose a palette, a paper and your stickers. Changes save automatically.</p>
        </div>
      </div>

      <section style={{ marginBottom: 34 }}>
        <h3 className="card-title" style={{ marginBottom: 14 }}>Colour palette</h3>
        <ThemeCards value={prefs.theme} onChange={(theme) => setPrefs({ theme })} />
      </section>

      <div className="grid g-dash" style={{ alignItems: 'start' }}>
        <motion.section className="card span-6" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="card-title">Paper grid</h3>
          <p className="muted" style={{ fontSize: 13.5, margin: '4px 0 16px' }}>Used on your day pages, weekly list and dashboard notes.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(92px, 1fr))', gap: 12 }}>
            {GRIDS.map((g) => (
              <button key={g.id} onClick={() => setPrefs({ grid: g.id })} style={{ display: 'grid', gap: 8, justifyItems: 'center', fontSize: 12.5, fontWeight: 600 }}>
                <motion.span className="paper" data-grid={g.id} whileHover={{ y: -3, rotate: -2 }}
                  style={{ width: '100%', aspectRatio: '1', borderRadius: 14, boxShadow: prefs.grid === g.id ? '0 0 0 3px var(--accent)' : 'var(--shadow)', ['--cell' as string]: '13px' }} />
                {g.name}
              </button>
            ))}
          </div>
        </motion.section>

        <motion.section className="card span-6" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.05 } }}>
          <div className="row between">
            <h3 className="card-title">Stickers</h3>
            <Segmented id="stk" value={prefs.stickers ? 'on' : 'off'} onChange={(v) => setPrefs({ stickers: v === 'on' })}
              options={[{ value: 'on', label: 'Show' }, { value: 'off', label: 'Hide' }]} />
          </div>
          <p className="muted" style={{ fontSize: 13.5, margin: '4px 0 14px' }}>
            Add them from the “Stickers” button on any day page. Drag to move; click one to rotate, resize or remove it.
          </p>
          <div className="row wrap" style={{ gap: 4 }}>
            {Object.keys(STICKERS).map((k, i) => (
              <motion.span key={k} className="sticker" style={{ position: 'static' }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.025, type: 'spring', stiffness: 400, damping: 15 }}
                whileHover={{ rotate: -10, scale: 1.15 }}>
                <StickerArt kind={k} size={46} />
              </motion.span>
            ))}
          </div>
          {stickerCount > 0 && (
            <button className="btn sm ghost" style={{ marginTop: 16 }} onClick={() => {
              if (confirm(`Remove all ${stickerCount} stickers from every page?`)) { update('stickers', () => ({})); toast('Stickers cleared') }
            }}>Clear all {stickerCount} placed stickers</button>
          )}
        </motion.section>

        <motion.section className="card span-6" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}>
          <h3 className="card-title" style={{ marginBottom: 16 }}>Profile</h3>
          <div className="form">
            <label className="field">Name<input className="input" value={prefs.name} onChange={(e) => setPrefs({ name: e.target.value })} /></label>
            <div className="field">I’m planning as a…
              <div className="role-pick">
                {([['student', 'Student', 'Study plans & student roadmaps', GraduationCap], ['professional', 'Working person', 'Work plans & career roadmaps', Briefcase]] as const).map(([r, t, s, Icon]) => (
                  <button key={r} type="button" className={prefs.role === r ? 'on' : ''} onClick={() => setPrefs({ role: r })}>
                    <Icon size={18} color="var(--accent)" /><b>{t}</b><span>{s}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section className="card span-6" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}>
          <h3 className="card-title" style={{ marginBottom: 16 }}>Account</h3>
          <div style={{ display: 'grid', gap: 12, fontSize: 14 }}>
            <div className="row between"><span className="muted">Email</span><b>{user.email}</b></div>
            <div className="row between">
              <span className="muted">Storage</span>
              <span className="chip">{mode === 'cloud' ? <><Cloud /> Synced to the cloud</> : <><HardDrive /> This browser only</>}</span>
            </div>
            {mode === 'local' && (
              <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>
                Your account and data are stored in this browser. Export a backup now and then; clearing your browser data would erase them.
              </p>
            )}
            <div className="row wrap" style={{ marginTop: 6 }}>
              <button className="btn ghost sm" onClick={exportData}><Download size={14} /> Export my data</button>
              <button className="btn sm" onClick={async () => { await signOut(); navigate('/') }}><LogOut size={14} /> Log out</button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}
