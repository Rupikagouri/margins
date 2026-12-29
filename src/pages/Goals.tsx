import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Check, Plus, Target, Trash2, X } from 'lucide-react'
import { useData } from '../lib/store'
import type { Check as CheckT, Goal } from '../lib/types'
import { daysBetween, shortDate, todayKey } from '../lib/date'
import { progress, uid } from '../lib/util'
import { Modal, Ring, Segmented, TagPicker, rise, stagger, toast } from '../components/ui'
import { GOAL_CATEGORIES } from '../data/templates'

export function CheckList({ items, onChange, placeholder = 'Add a step…' }: {
  items: CheckT[]; onChange: (items: CheckT[]) => void; placeholder?: string
}) {
  const [text, setText] = useState('')
  return (
    <div style={{ display: 'grid', gap: 2 }}>
      <AnimatePresence initial={false}>
        {items.map((m) => (
          <motion.div key={m.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className={`step ${m.done ? 'done' : ''}`} onClick={() => onChange(items.map((x) => (x.id === m.id ? { ...x, done: !x.done } : x)))}>
            <span className={`mini-check ${m.done ? 'on' : ''}`}>{m.done && <Check size={13} strokeWidth={3.5} />}</span>
            <span className="grow" style={{ fontSize: 14 }}>{m.text}</span>
            {m.due && <span className="muted" style={{ fontSize: 12 }}>{shortDate(m.due)}</span>}
            <button className="icon-btn" style={{ width: 26, height: 26 }} aria-label="Remove step"
              onClick={(e) => { e.stopPropagation(); onChange(items.filter((x) => x.id !== m.id)) }}><X size={13} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
      <form className="row" style={{ padding: '4px 10px' }} onSubmit={(e) => {
        e.preventDefault()
        if (!text.trim()) return
        onChange([...items, { id: uid(), text: text.trim(), done: false }])
        setText('')
      }}>
        <Plus size={16} color="var(--muted)" />
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder}
          style={{ flex: 1, border: 0, outline: 0, background: 'transparent', fontSize: 14, height: 34 }} />
      </form>
    </div>
  )
}

function GoalCard({ goal }: { goal: Goal }) {
  const { update } = useData()
  const set = (patch: Partial<Goal>) => update('goals', (gs) => gs.map((g) => (g.id === goal.id ? { ...g, ...patch } : g)))
  const p = progress(goal.milestones)
  const left = goal.target ? daysBetween(todayKey(), goal.target) : null
  return (
    <motion.div variants={rise} layout className="card" style={{ borderTop: `4px solid var(--tag-${goal.tag})` }}>
      <div className="row between" style={{ alignItems: 'flex-start' }}>
        <div className="grow">
          <div className="row wrap" style={{ gap: 6, marginBottom: 10 }}>
            <span className="chip accent" style={{ height: 24 }}>{goal.category}</span>
            {left !== null && <span className="chip" style={{ height: 24 }}>{left < 0 ? 'Past target' : `${left} days left`}</span>}
          </div>
          <h3 style={{ margin: 0, fontSize: 19, lineHeight: 1.25 }}>{goal.title}</h3>
          {goal.why && <p className="muted" style={{ margin: '6px 0 0', fontSize: 13.5 }}>{goal.why}</p>}
        </div>
        <Ring value={p} size={70} stroke={7} color={`var(--tag-${goal.tag})`}><span style={{ fontSize: 14 }}>{p}%</span></Ring>
      </div>
      <div style={{ borderTop: '1px solid var(--line)', margin: '16px -6px 0', paddingTop: 8 }}>
        <div className="eyebrow" style={{ padding: '0 10px 4px' }}>Milestones</div>
        <CheckList items={goal.milestones} onChange={(milestones) => {
          if (progress(milestones) === 100 && p < 100) toast('Goal complete — well done ✦')
          set({ milestones })
        }} placeholder="Add a milestone…" />
      </div>
      <div className="row between" style={{ marginTop: 10 }}>
        <span className="muted" style={{ fontSize: 12 }}>{goal.target ? `Target ${shortDate(goal.target)}` : 'No target date'}</span>
        <button className="icon-btn" aria-label="Delete goal" onClick={() => { if (confirm(`Delete “${goal.title}”?`)) update('goals', (gs) => gs.filter((g) => g.id !== goal.id)) }}>
          <Trash2 size={15} />
        </button>
      </div>
    </motion.div>
  )
}

export function Goals() {
  const { data, update } = useData()
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [form, setForm] = useState({ title: '', why: '', category: 'Learning', tag: 0, target: '', first: '' })

  const create = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) return
    const g: Goal = {
      id: uid(), title: form.title.trim(), why: form.why.trim(), category: form.category, tag: form.tag,
      target: form.target || undefined, createdAt: new Date().toISOString(),
      milestones: form.first.split('\n').map((s) => s.trim()).filter(Boolean).map((text) => ({ id: uid(), text, done: false })),
    }
    update('goals', (gs) => [g, ...gs])
    setForm({ title: '', why: '', category: 'Learning', tag: 0, target: '', first: '' })
    setOpen(false)
  }

  const cats = ['All', ...GOAL_CATEGORIES.filter((c) => data.goals.some((g) => g.category === c))]
  const shown = data.goals.filter((g) => filter === 'All' || g.category === filter)

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">Long-term</span>
          <h1 className="display">Goals</h1>
          <p>The things that take months, not days. Give each one a reason and a few milestones.</p>
        </div>
        <button className="btn" onClick={() => setOpen(true)}><Plus size={16} /> New goal</button>
      </div>

      {cats.length > 2 && <div style={{ marginBottom: 20 }}><Segmented id="goal-filter" value={filter} onChange={setFilter} options={cats.map((c) => ({ value: c, label: c }))} /></div>}

      {data.goals.length === 0 ? (
        <motion.div className="card empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 60 }}>
          <Target size={36} color="var(--accent)" />
          <span className="hand" style={{ marginTop: 10 }}>What do you want this year to be about?</span>
          <p style={{ margin: '0 0 18px' }}>Start with one goal. You can also start a roadmap and turn it into a goal.</p>
          <button className="btn" onClick={() => setOpen(true)}><Plus size={16} /> Add your first goal</button>
        </motion.div>
      ) : (
        <motion.div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', alignItems: 'start' }} variants={stagger} initial="hidden" animate="show">
          {shown.map((g) => <GoalCard key={g.id} goal={g} />)}
        </motion.div>
      )}

      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="display">A new goal</h3>
        <form className="form" onSubmit={create}>
          <label className="field">Goal<input className="input" autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Land a summer internship" /></label>
          <label className="field">Why it matters <span className="muted" style={{ fontWeight: 400 }}>(optional)</span>
            <input className="input" value={form.why} onChange={(e) => setForm({ ...form, why: e.target.value })} placeholder="A sentence to come back to on hard days" />
          </label>
          <div className="row wrap" style={{ gap: 14 }}>
            <label className="field grow">Category
              <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {GOAL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="field grow">Target date<input className="input" type="date" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} /></label>
          </div>
          <div className="field">Colour<TagPicker value={form.tag} onChange={(v) => setForm({ ...form, tag: v ?? 0 })} allowNone={false} /></div>
          <label className="field">Milestones <span className="muted" style={{ fontWeight: 400 }}>(one per line)</span>
            <textarea className="textarea" value={form.first} onChange={(e) => setForm({ ...form, first: e.target.value })} placeholder={'Update my resume\nApply to 10 companies\nPass two interviews'} />
          </label>
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button className="btn">Create goal</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
