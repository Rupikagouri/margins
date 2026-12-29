import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarRange, Plus, Trash2 } from 'lucide-react'
import { useData, useTasks } from '../lib/store'
import type { Plan } from '../lib/types'
import { addDays, daysBetween, shortDate, todayKey } from '../lib/date'
import { pct, progress, uid } from '../lib/util'
import { Bar, Modal, Ring, Segmented, TagPicker, rise, stagger, toast } from '../components/ui'
import { PLAN_TEMPLATES } from '../data/templates'
import { CheckList } from './Goals'

export function Plans() {
  const { data, update } = useData()
  const navigate = useNavigate()
  const student = data.prefs.role === 'student'
  const [open, setOpen] = useState(false)
  const [which, setWhich] = useState<'mine' | 'all'>('mine')
  const templates = PLAN_TEMPLATES.filter((t) => which === 'all' || t.role === data.prefs.role)
  const [form, setForm] = useState({ template: templates[0]?.id ?? 'blank', title: '', start: todayKey(), end: addDays(todayKey(), 21), tag: 1 })

  const pick = (id: string) => {
    const t = PLAN_TEMPLATES.find((x) => x.id === id)
    setForm({ ...form, template: id, title: t?.title ?? '', end: addDays(form.start, t?.days ?? 14) })
  }

  const create = (e: React.FormEvent) => {
    e.preventDefault()
    const t = PLAN_TEMPLATES.find((x) => x.id === form.template)
    const total = Math.max(1, daysBetween(form.start, form.end))
    const steps = (t?.steps ?? []).map((text, i, arr) => ({
      id: uid(), text, done: false, due: addDays(form.start, Math.round(((i + 1) / arr.length) * total)),
    }))
    const p: Plan = {
      id: uid(), title: form.title.trim() || t?.title || 'Untitled plan', kind: student ? 'study' : 'work', template: form.template,
      start: form.start, end: form.end, tag: form.tag, steps, notes: '', createdAt: new Date().toISOString(),
    }
    update('plans', (ps) => [p, ...ps])
    setOpen(false)
    navigate(`/app/plans/${p.id}`)
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">{student ? 'For your studies' : 'For your work'}</span>
          <h1 className="display">{student ? 'Study plans' : 'Work plans'}</h1>
          <p>{student ? 'Semesters, exam countdowns and assignments, broken into dated steps.' : 'OKRs, launches and skill sprints, broken into dated steps.'}</p>
        </div>
        <button className="btn" onClick={() => { pick(templates[0]?.id ?? 'blank'); setOpen(true) }}><Plus size={16} /> New plan</button>
      </div>

      {data.plans.length === 0 ? (
        <div className="card empty" style={{ padding: 50 }}>
          <CalendarRange size={34} color="var(--accent)" />
          <span className="hand" style={{ marginTop: 10 }}>Start from a template</span>
          <div className="row wrap" style={{ justifyContent: 'center', marginTop: 16, gap: 10 }}>
            {PLAN_TEMPLATES.filter((t) => t.role === data.prefs.role).map((t) => (
              <button key={t.id} className="btn ghost" onClick={() => { pick(t.id); setOpen(true) }}>{t.title}</button>
            ))}
          </div>
        </div>
      ) : (
        <motion.div className="grid g-cards" variants={stagger} initial="hidden" animate="show">
          {data.plans.map((p) => {
            const left = daysBetween(todayKey(), p.end)
            const elapsed = pct(Math.min(Math.max(0, daysBetween(p.start, todayKey())), daysBetween(p.start, p.end)), daysBetween(p.start, p.end))
            return (
              <motion.div variants={rise} key={p.id}>
                <Link to={`/app/plans/${p.id}`} className="card hover" style={{ display: 'block' }}>
                  <div className="row between">
                    <span className="chip" style={{ height: 24 }}><span className="dot" style={{ background: `var(--tag-${p.tag})` }} />{shortDate(p.start)} → {shortDate(p.end)}</span>
                    <span className="muted" style={{ fontSize: 12, fontWeight: 600 }}>{left < 0 ? 'Ended' : `${left}d left`}</span>
                  </div>
                  <div className="row" style={{ marginTop: 16, gap: 16 }}>
                    <Ring value={progress(p.steps)} size={64} stroke={7} color={`var(--tag-${p.tag})`}><span style={{ fontSize: 13 }}>{progress(p.steps)}%</span></Ring>
                    <div className="grow">
                      <b style={{ fontSize: 17 }}>{p.title}</b>
                      <div className="muted" style={{ fontSize: 13 }}>{p.steps.filter((s) => s.done).length} of {p.steps.length} steps</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <div className="row between muted" style={{ fontSize: 11.5, marginBottom: 5 }}><span>Time elapsed</span><span>{elapsed}%</span></div>
                    <Bar value={elapsed} />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      )}

      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="display">New plan</h3>
        <form className="form" onSubmit={create}>
          <div className="row between">
            <span className="field">Template</span>
            <Segmented id="tpl" value={which} onChange={setWhich} options={[{ value: 'mine', label: student ? 'Student' : 'Work' }, { value: 'all', label: 'All' }]} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[...templates, { id: 'blank', title: 'Blank plan', blurb: 'Start from nothing.' }].map((t) => (
              <button type="button" key={t.id} onClick={() => pick(t.id)} className="card" style={{
                padding: 12, textAlign: 'left', boxShadow: form.template === t.id ? '0 0 0 2px var(--accent)' : 'none',
              }}>
                <b style={{ fontSize: 13.5 }}>{t.title}</b>
                <div className="muted" style={{ fontSize: 12 }}>{t.blurb}</div>
              </button>
            ))}
          </div>
          <label className="field">Name<input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Physics final" /></label>
          <div className="row wrap" style={{ gap: 14 }}>
            <label className="field grow">Starts<input className="input" type="date" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} /></label>
            <label className="field grow">Ends<input className="input" type="date" value={form.end} min={form.start} onChange={(e) => setForm({ ...form, end: e.target.value })} /></label>
          </div>
          <div className="field">Colour<TagPicker value={form.tag} onChange={(v) => setForm({ ...form, tag: v ?? 0 })} allowNone={false} /></div>
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button className="btn">Create plan</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export function PlanDetail() {
  const { id } = useParams()
  const { data, update } = useData()
  const tasks = useTasks()
  const navigate = useNavigate()
  const plan = data.plans.find((p) => p.id === id)
  if (!plan) return <Navigate to="/app/plans" replace />

  const set = (patch: Partial<Plan>) => update('plans', (ps) => ps.map((p) => (p.id === plan.id ? { ...p, ...patch } : p)))
  const left = daysBetween(todayKey(), plan.end)
  const next = plan.steps.find((s) => !s.done)

  return (
    <div>
      <Link to="/app/plans" className="btn sm ghost" style={{ marginBottom: 18 }}><ArrowLeft size={14} /> All plans</Link>
      <div className="page-head">
        <div className="grow">
          <span className="eyebrow">{shortDate(plan.start)} → {shortDate(plan.end)}</span>
          <input className="display" value={plan.title} onChange={(e) => set({ title: e.target.value })} aria-label="Plan name"
            style={{ fontSize: 'clamp(32px, 4vw, 50px)', border: 0, outline: 0, background: 'transparent', width: '100%', padding: 0 }} />
        </div>
        <button className="icon-btn" aria-label="Delete plan" onClick={() => { if (confirm('Delete this plan?')) { update('plans', (ps) => ps.filter((p) => p.id !== plan.id)); navigate('/app/plans') } }}>
          <Trash2 size={17} />
        </button>
      </div>

      <div className="grid g-dash" style={{ alignItems: 'start' }}>
        <motion.div className="card span-8" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="card-title" style={{ marginBottom: 12 }}>Steps</h3>
          <CheckList items={plan.steps} onChange={(steps) => set({ steps })} />
          <h3 className="card-title" style={{ margin: '24px 0 10px' }}>Notes</h3>
          <textarea className="textarea" rows={6} value={plan.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="Resources, chapter lists, meeting notes…" />
        </motion.div>
        <motion.div className="span-4" style={{ display: 'grid', gap: 18 }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.08 } }}>
          <div className="card" style={{ display: 'grid', justifyItems: 'center', gap: 10, textAlign: 'center' }}>
            <Ring value={progress(plan.steps)} size={130} stroke={12} color={`var(--tag-${plan.tag})`}>
              <div><div className="display" style={{ fontSize: 34 }}>{progress(plan.steps)}%</div><div className="muted" style={{ fontSize: 11 }}>complete</div></div>
            </Ring>
            <b style={{ fontSize: 18 }}>{left < 0 ? 'This plan has ended' : left === 0 ? 'Ends today' : `${left} days to go`}</b>
          </div>
          {next && (
            <div className="card">
              <div className="eyebrow">Next step</div>
              <p style={{ fontWeight: 600, margin: '8px 0 14px' }}>{next.text}</p>
              <button className="btn sm soft" onClick={() => { tasks.add('day', todayKey(), `${plan.title}: ${next.text}`, plan.tag); toast('Added to today ✓') }}>
                <Plus size={14} /> Add to today’s page
              </button>
            </div>
          )}
          <div className="card">
            <div className="eyebrow" style={{ marginBottom: 10 }}>Dates</div>
            <div className="form" style={{ gap: 10 }}>
              <label className="field">Starts<input className="input" type="date" value={plan.start} onChange={(e) => set({ start: e.target.value })} /></label>
              <label className="field">Ends<input className="input" type="date" value={plan.end} onChange={(e) => set({ end: e.target.value })} /></label>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
