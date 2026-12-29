import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Grid3x3, History, Smile } from 'lucide-react'
import { useData, useTasks } from '../lib/store'
import { addDays, daysBetween, longDate, relativeDay, todayKey, weekDays, weekStart, weekdayShort } from '../lib/date'
import { GRIDS } from '../lib/themes'
import { progress } from '../lib/util'
import { Paper, StickerTray } from '../components/Paper'
import { TaskList } from '../components/TaskList'
import { Ring } from '../components/ui'

const pathFor = (k: string) => {
  const d = daysBetween(todayKey(), k)
  return d === 0 ? '/app/today' : d === 1 ? '/app/tomorrow' : `/app/day/${k}`
}

export function DayPage({ offset }: { offset?: number }) {
  const params = useParams()
  const dateKey = params.date ?? addDays(todayKey(), offset ?? 0)
  const navigate = useNavigate()
  const { data, update } = useData()
  const tasks = useTasks()
  const [dir, setDir] = useState(1)
  const [pop, setPop] = useState<'grid' | 'stickers' | null>(null)

  const go = (n: number) => {
    setDir(n)
    setPop(null)
    navigate(pathFor(addDays(dateKey, n)))
  }

  const list = tasks.listFor('day', dateKey)
  const isToday = dateKey === todayKey()
  const yesterday = addDays(dateKey, -1)
  const leftover = isToday ? tasks.listFor('day', yesterday).filter((t) => !t.done) : []
  const week = weekStart(dateKey)
  const pageKey = `day:${dateKey}`
  const title = relativeDay(dateKey)

  return (
    <div className="day-wrap">
      <div className="day-stage">
        <div className="day-toolbar">
          <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous day"><ChevronLeft size={18} /></button>
          <button className="icon-btn" onClick={() => go(1)} aria-label="Next day"><ChevronRight size={18} /></button>
          {!isToday && <Link to="/app/today" className="btn sm ghost">Jump to today</Link>}
          <div className="grow" />
          <div style={{ position: 'relative' }}>
            <button className={`btn sm ${pop === 'grid' ? '' : 'ghost'}`} onClick={() => setPop(pop === 'grid' ? null : 'grid')}><Grid3x3 size={15} /> Paper</button>
            <AnimatePresence>
              {pop === 'grid' && (
                <motion.div className="popover" style={{ right: 0, top: 42, width: 230 }} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <div className="eyebrow" style={{ marginBottom: 10 }}>Line grid</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {GRIDS.map((g) => (
                      <button key={g.id} onClick={() => update('prefs', (p) => ({ ...p, grid: g.id }))} style={{ display: 'grid', gap: 4, justifyItems: 'center', fontSize: 11, fontWeight: 600 }}>
                        <span className="paper" data-grid={g.id} style={{ width: 54, height: 54, borderRadius: 10, boxShadow: data.prefs.grid === g.id ? '0 0 0 2.5px var(--accent)' : 'none', ['--cell' as string]: '9px' }} />
                        {g.name}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div style={{ position: 'relative' }}>
            <button className={`btn sm ${pop === 'stickers' ? '' : 'ghost'}`} onClick={() => setPop(pop === 'stickers' ? null : 'stickers')}><Smile size={15} /> Stickers</button>
            <AnimatePresence>
              {pop === 'stickers' && (
                <motion.div className="popover" style={{ right: 0, top: 42 }} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <div className="eyebrow" style={{ marginBottom: 10 }}>Tap to stick · drag to move</div>
                  {data.prefs.stickers
                    ? <StickerTray pageKey={pageKey} onDone={() => setPop(null)} />
                    : <button className="btn sm" onClick={() => update('prefs', (p) => ({ ...p, stickers: true }))}>Turn stickers on</button>}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div key={dateKey} custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, rotateY: d > 0 ? 18 : -18, x: d > 0 ? 60 : -60 }),
              center: { opacity: 1, rotateY: 0, x: 0 },
              exit: (d: number) => ({ opacity: 0, rotateY: d > 0 ? -18 : 18, x: d > 0 ? -60 : 60 }),
            }}
            initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: dir > 0 ? 'left center' : 'right center' }}>
            <Paper pageKey={pageKey} className="day-paper">
              <div className="day-title">
                <h2>{title}</h2>
                <svg className="squiggle" width="34" height="26" viewBox="0 0 34 26" aria-hidden>
                  <path d="M2 6h28M5 13h24M2 20h28" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                </svg>
              </div>
              <div className="day-date">{longDate(dateKey)} · {list.filter((t) => t.done).length}/{list.length} done</div>

              {leftover.length > 0 && (
                <motion.button className="chip" style={{ margin: '0 0 10px 30px', cursor: 'pointer', position: 'relative', zIndex: 4 }} whileHover={{ scale: 1.03 }}
                  onClick={() => leftover.forEach((t) => tasks.move(t.id, 'day', dateKey))}>
                  <History /> Carry over {leftover.length} unfinished from yesterday
                </motion.button>
              )}

              <div style={{ position: 'relative', zIndex: 2, maxWidth: 640 }}>
                <TaskList scope="day" dateKey={dateKey} placeholder="Write a task and press Enter…"
                  moveTo={isToday ? { scope: 'day', key: addDays(dateKey, 1), label: 'Move to tomorrow' } : { scope: 'day', key: todayKey(), label: 'Move to today', back: true }} />
              </div>

              <div style={{ position: 'relative', zIndex: 2, maxWidth: 640, marginTop: 30 }}>
                <div className="hand" style={{ fontSize: 30, fontWeight: 700, paddingLeft: 30 }}>Notes</div>
                <textarea className="day-note" placeholder="Thoughts, reminders, a doodle in words…" value={data.notes[dateKey] ?? ''}
                  onChange={(e) => update('notes', (n) => ({ ...n, [dateKey]: e.target.value }))} rows={4} />
              </div>
            </Paper>
          </motion.div>
        </AnimatePresence>
      </div>

      <aside style={{ display: 'grid', gap: 18, paddingTop: 52 }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Ring value={progress(list)} size={78} stroke={8} />
          <div>
            <div className="eyebrow">{title}</div>
            <b style={{ fontSize: 22 }}>{list.filter((t) => t.done).length} of {list.length}</b>
            <div className="muted" style={{ fontSize: 13 }}>tasks complete</div>
          </div>
        </div>
        <div className="card">
          <div className="eyebrow" style={{ marginBottom: 12 }}>This week</div>
          <div style={{ display: 'grid', gap: 4 }}>
            {weekDays(week).map((k) => {
              const ts = tasks.listFor('day', k)
              const on = k === dateKey
              return (
                <button key={k} onClick={() => { setDir(k > dateKey ? 1 : -1); navigate(pathFor(k)) }} className="row"
                  style={{ padding: '8px 10px', borderRadius: 12, background: on ? 'var(--btn)' : 'transparent', color: on ? 'var(--btn-ink)' : 'inherit', transition: 'background .2s' }}>
                  <span style={{ width: 36, fontSize: 13, fontWeight: 700, textAlign: 'left' }}>{weekdayShort(k)}</span>
                  <span className="grow" style={{ textAlign: 'left', fontSize: 12.5, opacity: 0.7 }}>{k === todayKey() ? 'Today' : ''}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.8 }}>{ts.filter((t) => t.done).length}/{ts.length}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="card">
          <div className="row between" style={{ marginBottom: 6 }}>
            <span className="eyebrow">Weekly list</span>
            <Link to="/app/week" className="muted" style={{ fontSize: 12, fontWeight: 600 }}>Open →</Link>
          </div>
          {tasks.listFor('week', week).filter((t) => !t.done).slice(0, 6).map((t) => (
            <div key={t.id} className="row" style={{ fontSize: 13.5, padding: '7px 0', borderBottom: '1px dashed var(--line)' }}>
              <span className="grow">{t.text}</span>
              <button className="btn sm soft" style={{ height: 26, padding: '0 10px', fontSize: 12 }} onClick={() => tasks.move(t.id, 'day', dateKey)}>+ {title.toLowerCase()}</button>
            </div>
          ))}
          {tasks.listFor('week', week).filter((t) => !t.done).length === 0 && <p className="muted" style={{ fontSize: 13, margin: '6px 0 0' }}>Nothing waiting on the weekly list.</p>}
        </div>
      </aside>
    </div>
  )
}
