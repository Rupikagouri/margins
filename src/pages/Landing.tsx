import { motion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, CalendarDays, GraduationCap, Map, Palette, Sparkles, Sun, Target } from 'lucide-react'
import { useApp } from '../lib/store'
import { Logo } from '../components/Logo'
import { StickerArt } from '../components/Stickers'
import { ThemeCards } from '../components/ThemeCards'
import { Ring, rise, stagger } from '../components/ui'
import { ROADMAPS } from '../data/roadmaps'

const drawTick = {
  off: { pathLength: 0 },
  on: (i: number) => ({ pathLength: 1, transition: { delay: 1.1 + i * 0.4, duration: 0.4 } }),
} as unknown as Variants

const FEATURES = [
  { icon: Sun, title: 'A page for today', text: 'One calm sheet of paper for today, another for tomorrow. Flip between days like a real notebook.' },
  { icon: CalendarDays, title: 'Weekly lists', text: 'Things that need doing this week, without a date yet. Pull them into a day when you’re ready.' },
  { icon: Target, title: 'Long-term goals', text: 'Break big ambitions into milestones and watch the ring fill up over months.' },
  { icon: GraduationCap, title: 'Study & work plans', text: 'Templates for semesters, exam countdowns, OKRs and launches — with steps and deadlines.' },
  { icon: Map, title: 'Roadmaps & sources', text: 'Curated paths with the best free courses and docs, matched to students or working people.' },
  { icon: Palette, title: 'Make it yours', text: 'Ten colour palettes, five paper grids and a sheet of stickers you can drag anywhere.' },
]

function HeroArt() {
  const items = [
    { t: 'Finish chapter 4 notes', done: true, tag: 0 },
    { t: 'Email Prof. about project', done: true, tag: 1 },
    { t: '30 min DSA practice', done: false, tag: 4 },
    { t: 'Gym, then early night', done: false, tag: 2 },
  ]
  return (
    <div className="hero-art">
      <motion.div className="paper" data-grid="graph"
        style={{ position: 'absolute', left: '6%', top: '4%', width: '70%', height: '86%', padding: '30px 26px', rotate: -2 }}
        initial={{ opacity: 0, y: 40, rotate: -8 }} animate={{ opacity: 1, y: 0, rotate: -2 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        <div className="hand" style={{ fontSize: 50, fontWeight: 700, lineHeight: 1 }}>Today <span style={{ color: 'var(--accent)' }}>≡</span></div>
        <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', opacity: 0.55, fontWeight: 700, margin: '6px 0 18px' }}>Tuesday, March 4</div>
        {items.map((it, i) => (
          <motion.div key={i} className="row" style={{ height: 52 }} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.12 }}>
            <svg width="26" height="26" viewBox="0 0 26 26" style={{ flex: 'none' }}>
              <path d="M3.5 4.2c6.3-.9 12.6-.8 19 .1.7 5.9.6 11.8-.2 17.6-6.2.6-12.4.7-18.6-.1-.8-5.8-.9-11.7-.2-17.6z" fill="none" stroke="currentColor" strokeWidth="2.2" opacity=".75" />
              {it.done && <motion.path d="M6.5 13.5l4.5 5L21 5.5" fill="none" stroke="var(--accent)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"
                variants={drawTick} initial="off" animate="on" custom={i} />}
            </svg>
            <span className="dot" style={{ background: `var(--tag-${it.tag})` }} />
            <span className="hand" style={{ fontSize: 22, opacity: it.done ? 0.45 : 1, textDecoration: it.done ? 'line-through' : 'none', textDecorationColor: 'var(--accent)' }}>{it.t}</span>
          </motion.div>
        ))}
        {[['cloud', '82%', '-4%', -10], ['flower', '-8%', '62%', 12], ['bunny', '78%', '74%', 8]].map(([k, l, t, r], i) => (
          <motion.div key={k as string} className="sticker" style={{ left: l as string, top: t as string, rotate: r as number }}
            initial={{ scale: 0 }} animate={{ scale: 1, y: [0, -6, 0] }}
            transition={{ scale: { delay: 0.9 + i * 0.15, type: 'spring', stiffness: 300, damping: 14 }, y: { repeat: Infinity, duration: 4 + i, ease: 'easeInOut' } }}>
            <StickerArt kind={k as string} size={76} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="card" style={{ position: 'absolute', right: 0, top: '10%', width: 200, padding: 16 }}
        initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0, y: [0, -8, 0] }} transition={{ delay: 0.4, y: { repeat: Infinity, duration: 6, ease: 'easeInOut' } }}>
        <div className="eyebrow">This week</div>
        <div className="row" style={{ marginTop: 10 }}>
          <Ring value={72} size={64} stroke={8}><span style={{ fontSize: 14 }}>72%</span></Ring>
          <div style={{ fontSize: 12.5 }} className="muted"><b style={{ color: 'var(--ink)', fontSize: 15 }}>18 of 25</b><br />tasks done</div>
        </div>
      </motion.div>

      <motion.div className="card" style={{ position: 'absolute', right: '4%', bottom: '6%', width: 230, padding: 16 }}
        initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0, y: [0, 8, 0] }} transition={{ delay: 0.6, y: { repeat: Infinity, duration: 7, ease: 'easeInOut' } }}>
        <div className="row between"><span className="eyebrow">Goal</span><span className="chip accent" style={{ height: 22, fontSize: 11 }}>Learning</span></div>
        <div style={{ fontWeight: 700, margin: '8px 0 10px' }}>Get my first internship</div>
        <div className="bar"><motion.div initial={{ width: 0 }} animate={{ width: '60%' }} transition={{ delay: 1, duration: 1.2 }} /></div>
        <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>3 of 5 milestones</div>
      </motion.div>
    </div>
  )
}

export function Landing() {
  const { user, theme, setTheme } = useApp()
  return (
    <div className="land">
      <nav className="land-nav">
        <Link to="/" className="brand"><span className="logo"><Logo size={18} /></span>Margins</Link>
        <div className="row hide-sm" style={{ gap: 26, fontSize: 14, fontWeight: 600, color: 'var(--ink-2)' }}>
          <a href="#features">Features</a><a href="#themes">Themes</a><a href="#paths">Roadmaps</a>
        </div>
        <div className="row">
          {user ? (
            <Link to="/app" className="btn">Open my planner <ArrowRight size={16} /></Link>
          ) : (
            <>
              <Link to="/login" className="btn ghost hide-sm">Log in</Link>
              <Link to="/signup" className="btn">Get started</Link>
            </>
          )}
        </div>
      </nav>

      <section className="hero">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.span variants={rise} className="chip accent"><Sparkles /> For students & working people</motion.span>
          <motion.h1 variants={rise} className="display" style={{ marginTop: 20 }}>
            Plan your days<br />in the <em>margins.</em>
          </motion.h1>
          <motion.p variants={rise} className="lead">
            A minimalist planner that feels like paper. Today’s list, tomorrow’s list, the week ahead and the goals that take years — plus study plans and roadmaps to get you there.
          </motion.p>
          <motion.div variants={rise} className="row wrap">
            <Link to={user ? '/app' : '/signup'} className="btn" style={{ height: 50, padding: '0 24px' }}>
              {user ? 'Open my planner' : 'Create your free account'} <ArrowRight size={17} />
            </Link>
            <a href="#themes" className="btn ghost" style={{ height: 50, padding: '0 22px' }}>See the themes</a>
          </motion.div>
        </motion.div>
        <HeroArt />
      </section>

      <section className="section" id="features">
        <p className="eyebrow">What’s inside</p>
        <h2 className="display">Everything you plan, in one quiet place.</h2>
        <motion.div className="feature-grid" style={{ marginTop: 30 }} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          {FEATURES.map((f) => (
            <motion.div key={f.title} variants={rise} className="card hover">
              <div className="card-title"><span className="badge"><f.icon /></span>{f.title}</div>
              <p className="muted" style={{ margin: '12px 0 0', fontSize: 14 }}>{f.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="section" id="themes">
        <div className="row between wrap" style={{ alignItems: 'flex-end' }}>
          <div>
            <p className="eyebrow">Themes</p>
            <h2 className="display">Real palettes, not random gradients.</h2>
            <p className="muted" style={{ maxWidth: 520, margin: 0 }}>Five originals painted from moodboards, plus faithful versions of Catppuccin, Rosé Pine, Nord and Gruvbox. Tap one — this page changes with it.</p>
          </div>
          <span className="chip"><Palette /> Now: {theme.name}</span>
        </div>
        <div style={{ marginTop: 24 }}><ThemeCards value={theme.id} onChange={setTheme} strip /></div>
      </section>

      <section className="section" id="paths">
        <p className="eyebrow">Roadmaps & sources</p>
        <h2 className="display">A path for wherever you are.</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginTop: 26 }}>
          {([['student', 'For students', GraduationCap], ['professional', 'For working people', Briefcase]] as const).map(([role, label, Icon]) => (
            <motion.div key={role} className="card hover" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="card-title"><span className="badge"><Icon /></span>{label}</div>
              <div className="row wrap" style={{ marginTop: 16, gap: 8 }}>
                {ROADMAPS.filter((r) => r.audience === role || r.audience === 'both').map((r) => (
                  <span key={r.id} className="chip"><span className="dot" style={{ background: `var(--tag-${r.tag})` }} />{r.title}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section className="card" style={{ marginTop: 40, padding: '34px 30px', background: 'var(--accent-soft)', textAlign: 'center' }}
        initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
        <h2 className="display" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>Start with just today.</h2>
        <p className="muted" style={{ margin: '10px auto 22px', maxWidth: 440 }}>Write three things down. Tick them off. That’s the whole method — everything else is there when you need it.</p>
        <Link to={user ? '/app/today' : '/signup'} className="btn">Open today’s page <ArrowRight size={16} /></Link>
      </motion.section>

      <footer className="row between wrap muted" style={{ marginTop: 50, fontSize: 13 }}>
        <span className="brand" style={{ fontSize: 15 }}><span className="logo" style={{ width: 26, height: 26 }}><Logo size={14} /></span>Margins</span>
        <span>Made for calmer days · {new Date().getFullYear()}</span>
      </footer>
    </div>
  )
}
