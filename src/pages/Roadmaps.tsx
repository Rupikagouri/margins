import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, ExternalLink, Flag, Play, Target } from 'lucide-react'
import { useData } from '../lib/store'
import type { Goal } from '../lib/types'
import { todayKey } from '../lib/date'
import { pct, uid } from '../lib/util'
import { ROADMAP_ICONS, Ring, Segmented, rise, stagger, toast } from '../components/ui'
import { ROADMAPS, stepCount } from '../data/roadmaps'

export function Roadmaps() {
  const { data } = useData()
  const [filter, setFilter] = useState<'for-you' | 'started' | 'student' | 'professional' | 'all'>('for-you')
  const shown = ROADMAPS.filter((r) => {
    if (filter === 'for-you') return r.audience === data.prefs.role || r.audience === 'both'
    if (filter === 'started') return !!data.roadmaps[r.id]
    if (filter === 'all') return true
    return r.audience === filter || r.audience === 'both'
  })

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">Roadmaps & sources</span>
          <h1 className="display">Find your path</h1>
          <p>Step-by-step roadmaps with hand-picked courses, docs and tools. Most of the sources are free.</p>
        </div>
        <Segmented id="rm" value={filter} onChange={setFilter} options={[
          { value: 'for-you', label: 'For you' }, { value: 'started', label: 'Started' },
          { value: 'student', label: 'Students' }, { value: 'professional', label: 'Work' }, { value: 'all', label: 'All' },
        ]} />
      </div>
      <motion.div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }} variants={stagger} initial="hidden" animate="show" key={filter}>
        {shown.map((r) => {
          const Icon = ROADMAP_ICONS[r.icon]
          const prog = data.roadmaps[r.id]
          const p = prog ? pct(prog.done.length, stepCount(r)) : 0
          return (
            <motion.div variants={rise} key={r.id}>
              <Link to={`/app/roadmaps/${r.id}`} className="card hover" style={{ display: 'block', height: '100%', overflow: 'hidden' }}>
                <div className="row between" style={{ alignItems: 'flex-start' }}>
                  <span style={{ width: 52, height: 52, borderRadius: 16, display: 'grid', placeItems: 'center', background: `color-mix(in srgb, var(--tag-${r.tag}) 20%, transparent)` }}>
                    <Icon size={24} color={`var(--tag-${r.tag})`} />
                  </span>
                  {prog ? <Ring value={p} size={50} stroke={5} color={`var(--tag-${r.tag})`}><span style={{ fontSize: 11 }}>{p}%</span></Ring>
                    : <span className="chip" style={{ height: 24 }}>{r.duration}</span>}
                </div>
                <h3 style={{ margin: '16px 0 6px', fontSize: 18 }}>{r.title}</h3>
                <p className="muted" style={{ margin: 0, fontSize: 13.5 }}>{r.summary}</p>
                <div className="row wrap" style={{ gap: 6, marginTop: 14 }}>
                  <span className="chip" style={{ height: 24, fontSize: 11.5 }}>{r.stages.length} stages</span>
                  <span className="chip" style={{ height: 24, fontSize: 11.5 }}>{r.sources.length} sources</span>
                  <span className="chip" style={{ height: 24, fontSize: 11.5 }}>{r.audience === 'both' ? 'Everyone' : r.audience === 'student' ? 'Students' : 'Professionals'}</span>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
      {shown.length === 0 && <div className="card empty"><span className="hand">Nothing started yet</span>Open any roadmap and press “Start”.</div>}
    </div>
  )
}

export function RoadmapDetail() {
  const { id } = useParams()
  const { data, update } = useData()
  const r = ROADMAPS.find((x) => x.id === id)
  if (!r) return <Navigate to="/app/roadmaps" replace />

  const prog = data.roadmaps[r.id]
  const done = new Set(prog?.done ?? [])
  const total = stepCount(r)
  const p = pct(done.size, total)
  const Icon = ROADMAP_ICONS[r.icon]
  const goalExists = data.goals.some((g) => g.fromRoadmap === r.id)

  const toggle = (stepId: string) =>
    update('roadmaps', (all) => {
      const cur = all[r.id] ?? { started: todayKey(), done: [] }
      const next = cur.done.includes(stepId) ? cur.done.filter((s) => s !== stepId) : [...cur.done, stepId]
      if (next.length === total && cur.done.length < total) toast('Roadmap complete ✦')
      return { ...all, [r.id]: { ...cur, done: next } }
    })

  const makeGoal = () => {
    const g: Goal = {
      id: uid(), title: r.title, why: r.summary, category: r.audience === 'professional' ? 'Career' : 'Learning', tag: r.tag,
      createdAt: new Date().toISOString(), fromRoadmap: r.id,
      milestones: r.stages.map((s) => ({ id: uid(), text: s.title, done: s.steps.every((st) => done.has(st.id)) })),
    }
    update('goals', (gs) => [g, ...gs])
    toast('Added to your goals ✓')
  }

  return (
    <div>
      <Link to="/app/roadmaps" className="btn sm ghost" style={{ marginBottom: 18 }}><ArrowLeft size={14} /> All roadmaps</Link>
      <motion.div className="card" style={{ padding: 28, marginBottom: 22, overflow: 'hidden' }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ position: 'absolute', right: -60, top: -60, width: 260, height: 260, borderRadius: '50%', background: `color-mix(in srgb, var(--tag-${r.tag}) 16%, transparent)` }} />
        <div className="row wrap" style={{ gap: 26, position: 'relative' }}>
          <div className="grow" style={{ minWidth: 260 }}>
            <div className="row" style={{ gap: 8, marginBottom: 14 }}>
              <span className="chip"><Icon />{r.duration}</span>
              <span className="chip">{total} steps</span>
            </div>
            <h1 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>{r.title}</h1>
            <p className="muted" style={{ maxWidth: 520, margin: '10px 0 18px' }}>{r.summary}</p>
            <div className="row wrap">
              {!prog ? (
                <button className="btn" onClick={() => update('roadmaps', (all) => ({ ...all, [r.id]: { started: todayKey(), done: [] } }))}><Play size={15} /> Start this roadmap</button>
              ) : (
                <span className="chip accent"><Flag /> Started {new Date(prog.started).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
              )}
              <button className="btn ghost" onClick={makeGoal} disabled={goalExists}><Target size={15} /> {goalExists ? 'In your goals' : 'Make it a goal'}</button>
            </div>
          </div>
          <Ring value={p} size={140} stroke={12} color={`var(--tag-${r.tag})`}>
            <div><div className="display" style={{ fontSize: 36 }}>{p}%</div><div className="muted" style={{ fontSize: 11 }}>{done.size}/{total} steps</div></div>
          </Ring>
        </div>
      </motion.div>

      <div className="grid g-dash" style={{ alignItems: 'start' }}>
        <motion.div className="card span-7" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.05 } }}>
          <h3 className="card-title" style={{ marginBottom: 20 }}>The path</h3>
          {r.stages.map((s, i) => {
            const stageDone = s.steps.every((st) => done.has(st.id))
            return (
              <div key={s.title} className="stage">
                <span className={`stage-num ${stageDone ? 'done' : ''}`}>{stageDone ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
                <b style={{ display: 'block', marginBottom: 6, paddingTop: 3 }}>{s.title}</b>
                {s.steps.map((st) => (
                  <div key={st.id} className={`step ${done.has(st.id) ? 'done' : ''}`} onClick={() => toggle(st.id)} role="checkbox" aria-checked={done.has(st.id)} tabIndex={0}
                    onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), toggle(st.id))}>
                    <motion.span className={`mini-check ${done.has(st.id) ? 'on' : ''}`} animate={{ scale: done.has(st.id) ? [1, 1.25, 1] : 1 }}>
                      {done.has(st.id) && <Check size={13} strokeWidth={3.5} />}
                    </motion.span>
                    <span style={{ fontSize: 14 }}>{st.text}</span>
                  </div>
                ))}
              </div>
            )
          })}
        </motion.div>
        <motion.div className="card span-5" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}>
          <h3 className="card-title" style={{ marginBottom: 12 }}>Sources</h3>
          <div style={{ display: 'grid', gap: 4 }}>
            {r.sources.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="source">
                <span className="source-icon"><ExternalLink size={16} /></span>
                <div className="grow">
                  <b style={{ fontSize: 14 }}>{s.title}</b>
                  <div className="muted" style={{ fontSize: 12 }}>{s.kind} · {s.free ? 'Free' : 'Paid / freemium'}</div>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
