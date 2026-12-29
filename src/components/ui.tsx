import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import {
  BookOpen, Braces, Briefcase, ChartColumn, Code, Compass, Crosshair, GraduationCap, Kanban, Languages, Mic, PenTool, Users,
} from 'lucide-react'
import { cx } from '../lib/util'

export const ROADMAP_ICONS: Record<string, typeof Code> = {
  code: Code, graduation: GraduationCap, braces: Braces, chart: ChartColumn, briefcase: Briefcase, languages: Languages,
  focus: Crosshair, compass: Compass, users: Users, mic: Mic, kanban: Kanban, pen: PenTool, book: BookOpen,
}

export function Ring({ value, size = 96, stroke = 10, color = 'var(--accent)', children }: {
  value: number; size?: number; stroke?: number; color?: string; children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent-soft)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - Math.min(100, value) / 100) }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="ring-label">{children ?? `${value}%`}</div>
    </div>
  )
}

export function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const mv = useMotionValue(0)
  const text = useTransform(mv, (v) => v.toFixed(decimals))
  useEffect(() => {
    const c = animate(mv, to, { duration: 1.1, ease: [0.22, 1, 0.36, 1] })
    return c.stop
  }, [to, mv])
  return <motion.span>{text}</motion.span>
}

export function Bar({ value }: { value: number }) {
  return (
    <div className="bar">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
    </div>
  )
}

export function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="modal" role="dialog" aria-modal
            initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Segmented<T extends string>({ value, options, onChange, id }: {
  value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void; id: string
}) {
  return (
    <div className="seg" role="tablist">
      {options.map((o) => (
        <button key={o.value} role="tab" aria-selected={o.value === value} className={cx(o.value === value && 'on')} onClick={() => onChange(o.value)}>
          {o.value === value && <motion.span layoutId={`seg-${id}`} className="seg-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  )
}

export function TagPicker({ value, onChange, allowNone = true }: { value: number | null; onChange: (v: number | null) => void; allowNone?: boolean }) {
  return (
    <div className="tag-picker" role="radiogroup" aria-label="Colour tag">
      {[0, 1, 2, 3, 4].map((i) => (
        <button key={i} type="button" aria-label={`Tag ${i + 1}`} className={cx(value === i && 'on')}
          style={{ background: `var(--tag-${i})`, color: `var(--tag-${i})` }}
          onClick={() => onChange(allowNone && value === i ? null : i)} />
      ))}
    </div>
  )
}

let toastSet: ((m: string | null) => void) | null = null
export const toast = (m: string) => toastSet?.(m)

export function Toaster() {
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    toastSet = setMsg
    return () => { toastSet = null }
  }, [])
  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(null), 2400)
    return () => clearTimeout(t)
  }, [msg])
  return (
    <AnimatePresence>
      {msg && (
        <motion.div className="toast" initial={{ opacity: 0, y: 20, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 10, x: '-50%' }}>
          {msg}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
export const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}
