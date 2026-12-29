import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTasks } from '../lib/store'
import { addDays, daysBetween, shortDate, todayKey, weekDays, weekStart, weekdayShort } from '../lib/date'
import { progress } from '../lib/util'
import { Paper } from '../components/Paper'
import { TaskList } from '../components/TaskList'
import { Bar, rise, stagger } from '../components/ui'

export function WeekPage() {
  const [week, setWeek] = useState(() => weekStart(todayKey()))
  const tasks = useTasks()
  const days = weekDays(week)
  const all = [...tasks.listFor('week', week), ...days.flatMap((k) => tasks.listFor('day', k))]
  const thisWeek = week === weekStart(todayKey())

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">{thisWeek ? 'This week' : daysBetween(weekStart(todayKey()), week) > 0 ? 'Upcoming week' : 'Past week'}</span>
          <h1 className="display">{shortDate(days[0])} – {shortDate(days[6])}</h1>
          <p>Things for “sometime this week” live on the left. Pull them onto a day when you know when.</p>
        </div>
        <div className="row">
          <button className="icon-btn" aria-label="Previous week" onClick={() => setWeek(addDays(week, -7))}><ChevronLeft size={18} /></button>
          {!thisWeek && <button className="btn sm ghost" onClick={() => setWeek(weekStart(todayKey()))}>This week</button>}
          <button className="icon-btn" aria-label="Next week" onClick={() => setWeek(addDays(week, 7))}><ChevronRight size={18} /></button>
          <div style={{ width: 160, marginLeft: 8 }}>
            <div className="row between" style={{ fontSize: 12, marginBottom: 6 }}><span className="muted">Week progress</span><b>{progress(all)}%</b></div>
            <Bar value={progress(all)} />
          </div>
        </div>
      </div>

      <div className="grid g-dash" style={{ alignItems: 'start' }}>
        <motion.div className="span-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Paper pageKey={`week:${week}`} style={{ padding: '26px 18px 20px', minHeight: 520 }}>
            <div className="hand" style={{ fontSize: 44, fontWeight: 700, paddingLeft: 30, lineHeight: 1 }}>Weekly list</div>
            <div className="day-date" style={{ marginTop: 6 }}>{tasks.listFor('week', week).filter((t) => !t.done).length} open</div>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <TaskList scope="week" dateKey={week} placeholder="Something for this week…"
                moveTo={{ scope: 'day', key: thisWeek ? todayKey() : week, label: thisWeek ? 'Do it today' : 'Put on Monday' }} />
            </div>
          </Paper>
        </motion.div>

        <motion.div className="span-7 grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }} variants={stagger} initial="hidden" animate="show" key={week}>
          {days.map((k) => {
            const ts = tasks.listFor('day', k)
            const isToday = k === todayKey()
            const href = isToday ? '/app/today' : daysBetween(todayKey(), k) === 1 ? '/app/tomorrow' : `/app/day/${k}`
            return (
              <motion.div variants={rise} key={k}>
                <Paper style={{ padding: 14, minHeight: 190, outline: isToday ? '2px solid var(--accent)' : 'none', outlineOffset: 3 }}>
                  <Link to={href} className="row between" style={{ marginBottom: 8 }}>
                    <span className="hand" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1 }}>{weekdayShort(k)}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.55 }}>{isToday ? 'TODAY' : shortDate(k).toUpperCase()}</span>
                  </Link>
                  <div style={{ display: 'grid', gap: 2 }}>
                    {ts.slice(0, 5).map((t) => (
                      <button key={t.id} className="row" style={{ gap: 8, padding: '3px 0', textAlign: 'left' }} onClick={() => tasks.toggle(t.id)}>
                        <span className={`mini-check ${t.done ? 'on' : ''}`} style={{ width: 16, height: 16, borderRadius: 5 }}>{t.done && <Check size={11} strokeWidth={3.5} />}</span>
                        <span className="hand" style={{ fontSize: 18, lineHeight: 1.15, opacity: t.done ? 0.45 : 1, textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
                      </button>
                    ))}
                    {ts.length > 5 && <Link to={href} style={{ fontSize: 12, fontWeight: 600, opacity: 0.6 }}>+{ts.length - 5} more</Link>}
                    {ts.length === 0 && <Link to={href} className="hand" style={{ fontSize: 18, opacity: 0.4 }}>+ plan this day</Link>}
                  </div>
                </Paper>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
