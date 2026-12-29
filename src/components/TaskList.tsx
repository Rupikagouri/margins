import { AnimatePresence, Reorder, motion, useDragControls, type Variants } from 'framer-motion'
import { useState } from 'react'
import { ArrowRight, CornerUpLeft, GripVertical, Star, Trash2 } from 'lucide-react'
import { useTasks } from '../lib/store'
import type { Task } from '../lib/types'
import { cx } from '../lib/util'
import { TagPicker } from './ui'

// Typed loosely: framer-motion's SVG types reject pathLength numbers under this TS setup.
const tickVariants = {
  on: { pathLength: 1, opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  off: { pathLength: 0, opacity: 0, transition: { duration: 0.15 } },
} as unknown as Variants

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button className="check" role="checkbox" aria-checked={checked} aria-label={label} onClick={onChange}>
      <svg viewBox="0 0 26 26" width="26" height="26">
        <path className="box" d="M3.5 4.2c6.3-.9 12.6-.8 19 .1.7 5.9.6 11.8-.2 17.6-6.2.6-12.4.7-18.6-.1-.8-5.8-.9-11.7-.2-17.6z" />
        <motion.path
          className="tick" d="M6.5 13.5l4.5 5L21 5.5"
          initial={false}
          variants={tickVariants}
          animate={checked ? 'on' : 'off'}
        />
      </svg>
      <AnimatePresence>
        {checked && (
          <motion.span key="burst" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} exit={{ opacity: 0 }}>
            {Array.from({ length: 7 }, (_, i) => {
              const a = (i / 7) * Math.PI * 2
              return (
                <motion.i key={i}
                  style={{ position: 'absolute', left: 11, top: 11, width: 5, height: 5, borderRadius: 3, background: `var(--tag-${i % 5})` }}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: Math.cos(a) * 24, y: Math.sin(a) * 24, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              )
            })}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

export function TaskList({ scope, dateKey, placeholder = 'Add a task…', moveTo, compact = false }: {
  scope: Task['scope']
  dateKey: string
  placeholder?: string
  moveTo?: { scope: Task['scope']; key: string; label: string; back?: boolean }
  compact?: boolean
}) {
  const t = useTasks()
  const tasks = t.listFor(scope, dateKey)
  const [text, setText] = useState('')
  const [tag, setTag] = useState<number | null>(null)

  const submit = () => {
    const v = text.trim()
    if (!v) return
    t.add(scope, dateKey, v, tag)
    setText('')
  }

  return (
    <div>
      <Reorder.Group axis="y" values={tasks} onReorder={t.reorder} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} moveTo={moveTo} compact={compact} />
          ))}
        </AnimatePresence>
      </Reorder.Group>
      <form className="add-row" onSubmit={(e) => { e.preventDefault(); submit() }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
        {!compact && <TagPicker value={tag} onChange={setTag} />}
      </form>
    </div>
  )
}

function TaskRow({ task, moveTo, compact }: { task: Task; moveTo?: { scope: Task['scope']; key: string; label: string; back?: boolean }; compact: boolean }) {
  const t = useTasks()
  const controls = useDragControls()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  const commit = () => {
    setEditing(false)
    const v = draft.trim()
    if (v && v !== task.text) t.patch(task.id, { text: v })
    else setDraft(task.text)
  }

  return (
    <Reorder.Item
      value={task} dragListener={false} dragControls={controls}
      className={cx('task', task.done && 'done')}
      initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30, transition: { duration: 0.2 } }}
      whileDrag={{ scale: 1.02, boxShadow: '0 16px 30px -14px rgba(0,0,0,.35)', background: 'var(--paper)' }}
      style={{ position: 'relative' }}
    >
      <span className="handle" onPointerDown={(e) => controls.start(e)} aria-hidden><GripVertical size={16} /></span>
      <Checkbox checked={task.done} onChange={() => t.toggle(task.id)} label={task.text} />
      {task.tag !== null && (
        <button className="tag-dot" title="Change colour" aria-label="Change colour tag"
          style={{ background: `var(--tag-${task.tag})`, color: `var(--tag-${task.tag})` }}
          onClick={() => t.patch(task.id, { tag: task.tag === 4 ? null : (task.tag ?? -1) + 1 })} />
      )}
      {editing ? (
        <input className="task-text" autoFocus value={draft} style={{ border: 0, background: 'transparent', color: 'inherit' }}
          onChange={(e) => setDraft(e.target.value)} onBlur={commit}
          onKeyDown={(e) => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') { setDraft(task.text); setEditing(false) } }} />
      ) : (
        <span className="task-text" onDoubleClick={() => setEditing(true)} title="Double-click to edit">
          <span className={cx('task-label', task.done && 'struck')}>{task.text}</span>
        </span>
      )}
      <div className="task-actions">
        {task.tag === null && !compact && (
          <button className="icon-btn add-colour" title="Add colour" aria-label="Add colour tag" onClick={() => t.patch(task.id, { tag: 0 })}>
            <span className="tag-dot" style={{ background: 'transparent', border: '1.5px dashed currentColor', boxShadow: 'none' }} />
          </button>
        )}
        <button className={cx('icon-btn', task.starred && 'star-on')} title="Star" aria-label="Star task" onClick={() => t.patch(task.id, { starred: !task.starred })}>
          <Star size={15} fill={task.starred ? 'currentColor' : 'none'} />
        </button>
        {moveTo && !task.done && (
          <button className="icon-btn" title={moveTo.label} aria-label={moveTo.label} onClick={() => t.move(task.id, moveTo.scope, moveTo.key)}>
            {moveTo.back ? <CornerUpLeft size={15} /> : <ArrowRight size={15} />}
          </button>
        )}
        <button className="icon-btn" title="Delete" aria-label="Delete task" onClick={() => t.remove(task.id)}>
          <Trash2 size={15} />
        </button>
      </div>
      {task.starred && !task.done && (
        <Star className="star-flag" size={14} fill="currentColor" style={{ color: 'var(--tag-2)', flex: 'none' }} aria-label="Starred" />
      )}
    </Reorder.Item>
  )
}
