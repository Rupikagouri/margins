import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, Flame, GraduationCap, Briefcase, Map, Sun, Sunrise, Target } from 'lucide-react'
import { useData } from '../lib/store'
import { addDays, daysBetween, greeting, longDate, shortDate, todayKey, tomorrowKey, weekDays, weekStart, weekdayLetter } from '../lib/date'
import { pct, progress } from '../lib/util'
import { Paper } from '../components/Paper'
import { TaskList } from '../components/TaskList'
import { Bar, CountUp, ROADMAP_ICONS, Ring, rise, stagger } from '../components/ui'
import { ROADMAPS, forRole, stepCount } from '../data/roadmaps'

export function Dashboard() {
  const { data } = useData()
  const today = todayKey()
  const week = weekStart(today)
  const days = weekDays(week)
  const dayTasks = (k: string) => data.tasks.filter((t) => t.scope === 'day' && t.key === k)
  const todays = dayTasks(today)
  const weekTasks = [...days.flatMap(dayTasks), ...data.tasks.filter((t) => t.scope === 'week' && t.key === week)]
  const todayPct = progress(todays)
  const weekPct = progress(weekTasks)
  const goalPct = data.goals.length ? Math.round(data.goals.reduce((n, g) => n + progress(g.milestones), 0) / data.goals.length) : 0
  const bars = days.map((k) => ({ k, done: dayTasks(k).filter((t) => t.done).length, total: dayTasks(k).length }))
  const maxBar = Math.max(1, ...bars.map((b) => b.total))

  let streak = 0
  for (let k = dayTasks(today).some((t) => t.done) ? today : addDays(today, -1); dayTasks(k).some((t) => t.done); k = addDays(k, -1)) streak++

  const student = data.prefs.role === 'student'
  const activeRoadmaps = Object.keys(data.roadmaps).map((id) => ROADMAPS.find((r) => r.id === id)).filter(Boolean) as typeof ROADMAPS
  const suggested = forRole(data.prefs.role).filter((r) => !data.roadmaps[r.id])
  const roadmapCards = [...activeRoadmaps, ...suggested].slice(0, 4)
  const plans = [...data.plans].sort((a, b) => a.end.localeCompare(b.end)).slice(0, 3)
  const first = data.prefs.name.split(' ')[0]

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="grid g-dash">
      {/* hero */}
      <motion.section variants={rise} className="span-8 dash-hero">
        <div>
          <div className="row wrap" style={{ gap: 8, marginBottom: 16 }}>
            <span className="chip">{longDate(today)}</span>
            <span className="chip accent">{student ? <GraduationCap /> : <Briefcase />}{student ? 'Student' : 'Professional'}</span>
            {streak > 0 && <span className="chip"><Flame color="var(--tag-3)" />{streak}-day streak</span>}
          </div>
          <h1 className="display" style={{ fontSize: 'clamp(38px, 4.6vw, 60px)' }}>{greeting()},<br />{first}.</h1>
          <p className="muted" style={{ margin: '12px 0 22px', maxWidth: 380 }}>
            {todays.length === 0 ? 'Your page for today is blank. Start with one thing.'
              : todayPct === 100 ? 'Everything on today’s page is done. Lovely.'
              : `${todays.filter((t) => !t.done).length} thing${todays.filter((t) => !t.done).length === 1 ? '' : 's'} left on today’s page.`}
          </p>
          <div className="row" style={{ alignItems: 'stretch', gap: 16 }}>
            <div className="ticks-v" aria-hidden style={{ display: 'grid', alignContent: 'space-between', fontSize: 10, color: 'var(--muted)', fontWeight: 600 }}>
              {[100, 75, 50, 25, 0].map((n) => <span key={n}>{n}</span>)}
            </div>
            <div style={{ width: 3, borderRadius: 3, background: 'var(--accent-soft)', position: 'relative' }}>
              <motion.div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, borderRadius: 3, background: 'var(--accent)' }} initial={{ height: 0 }} animate={{ height: `${todayPct}%` }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />
            </div>
            <div>
              <div className="eyebrow">Today’s progress</div>
              <div className="display" style={{ fontSize: 'clamp(64px, 8vw, 104px)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, letterSpacing: '-0.05em' }}>
                <CountUp to={todayPct} /><span style={{ fontSize: '0.3em', color: 'var(--muted)', letterSpacing: 0 }}>/100</span>
              </div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <div className="row between">
            <span style={{ fontSize: 13, fontWeight: 600 }}>Done this week</span>
            <span className="chip accent" style={{ height: 24 }}>{weekTasks.filter((t) => t.done).length} done</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120, marginTop: 14 }}>
            {bars.map((b, i) => (
              <Link to={b.k === today ? '/app/today' : `/app/day/${b.k}`} key={b.k} style={{ flex: 1, display: 'grid', gap: 6, justifyItems: 'center', height: '100%', alignContent: 'end' }} title={`${shortDate(b.k)}: ${b.done}/${b.total}`}>
                <div style={{ width: '100%', height: 96, display: 'flex', alignItems: 'flex-end', borderRadius: 8, background: 'var(--accent-soft)', overflow: 'hidden' }}>
                  <motion.div style={{ width: '100%', borderRadius: 8, background: b.k === today ? 'var(--accent)' : `color-mix(in srgb, var(--accent) ${55 + i * 5}%, transparent)` }}
                    initial={{ height: 0 }} animate={{ height: `${(b.done / maxBar) * 100}%` }} transition={{ delay: 0.3 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: b.k === today ? 'var(--ink)' : 'var(--muted)' }}>{weekdayLetter(b.k)}</span>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* rings */}
      <motion.section variants={rise} className="card span-4">
        <div className="row between">
          <h3 className="card-title"><span className="badge"><Target /></span>At a glance</h3>
          <span className="muted" style={{ fontSize: 12 }}>{data.goals.length} goal{data.goals.length === 1 ? '' : 's'}</span>
        </div>
        <div className="row" style={{ justifyContent: 'space-around', marginTop: 20 }}>
          {[['Today', todayPct, 'var(--tag-0)'], ['Week', weekPct, 'var(--tag-1)'], ['Goals', goalPct, 'var(--tag-4)']].map(([label, v, c]) => (
            <div key={label as string} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
              <Ring value={v as number} size={86} stroke={9} color={c as string}><span style={{ fontSize: 16 }}>{v}%</span></Ring>
              <span style={{ fontSize: 12, fontWeight: 600 }} className="muted">{label}</span>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--line)', marginTop: 20, paddingTop: 14, display: 'grid', gap: 10 }}>
          {[
            ['Starred today', todays.filter((t) => t.starred && !t.done).length],
            ['Planned for tomorrow', dayTasks(tomorrowKey()).length],
            ['Open weekly tasks', data.tasks.filter((t) => t.scope === 'week' && t.key === week && !t.done).length],
          ].map(([l, n]) => (
            <div key={l as string} className="row between" style={{ fontSize: 13.5 }}><span className="muted">{l}</span><b>{n}</b></div>
          ))}
        </div>
      </motion.section>

      {/* day previews */}
      {([['Today', today, '/app/today', Sun], ['Tomorrow', tomorrowKey(), '/app/tomorrow', Sunrise]] as const).map(([label, k, to, Icon]) => (
        <motion.section variants={rise} key={label} className="span-4">
          <Paper className="card-paper" style={{ padding: '18px 14px 8px', minHeight: 300 }}>
            <div className="row between" style={{ padding: '0 8px 6px' }}>
              <span className="hand" style={{ fontSize: 32, fontWeight: 700 }}><Icon size={20} style={{ marginRight: 6, verticalAlign: -2 }} />{label}</span>
              <Link to={to} className="icon-btn" aria-label={`Open ${label}`} style={{ color: 'var(--paper-ink)' }}><ArrowUpRight size={18} /></Link>
            </div>
            <TaskList scope="day" dateKey={k} compact placeholder={`Add to ${label.toLowerCase()}…`} />
          </Paper>
        </motion.section>
      ))}

      <motion.section variants={rise} className="card span-4">
        <div className="row between">
          <h3 className="card-title"><span className="badge"><CalendarDays /></span>This week</h3>
          <Link to="/app/week" className="icon-btn" aria-label="Open week"><ArrowUpRight size={18} /></Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginTop: 16 }}>
          {bars.map((b) => {
            const p = pct(b.done, b.total)
            return (
              <Link key={b.k} to={b.k === today ? '/app/today' : `/app/day/${b.k}`} style={{
                aspectRatio: '1', borderRadius: 12, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700,
                background: b.total ? `color-mix(in srgb, var(--accent) ${20 + p * 0.8}%, transparent)` : 'var(--accent-soft)',
                color: p > 60 ? 'var(--accent-ink)' : 'var(--ink)', outline: b.k === today ? '2px solid var(--ink)' : 'none', outlineOffset: 2,
              }} title={`${shortDate(b.k)} · ${b.done}/${b.total}`}>
                {weekdayLetter(b.k)}
              </Link>
            )
          })}
        </div>
        <div style={{ marginTop: 18, display: 'grid', gap: 8 }}>
          {data.tasks.filter((t) => t.scope === 'week' && t.key === week).slice(0, 4).map((t) => (
            <div key={t.id} className="row" style={{ fontSize: 14 }}>
              <span className="dot" style={{ background: t.done ? 'var(--accent)' : 'var(--line)' }} />
              <span style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--muted)' : undefined }}>{t.text}</span>
            </div>
          ))}
          {!data.tasks.some((t) => t.scope === 'week' && t.key === week) && <p className="muted" style={{ margin: 0, fontSize: 13.5 }}>No weekly tasks yet — things to do “sometime this week” go here.</p>}
        </div>
      </motion.section>

      {/* goals */}
      <motion.section variants={rise} className="card span-6">
        <div className="row between">
          <h3 className="card-title"><span className="badge"><Target /></span>Long-term goals</h3>
          <Link to="/app/goals" className="btn sm ghost">All goals <ArrowRight size={14} /></Link>
        </div>
        <div style={{ display: 'grid', gap: 16, marginTop: 18 }}>
          {data.goals.slice(0, 4).map((g) => (
            <div key={g.id}>
              <div className="row between" style={{ fontSize: 14, marginBottom: 7 }}>
                <span className="row" style={{ gap: 8 }}><span className="dot" style={{ background: `var(--tag-${g.tag})` }} /><b>{g.title}</b></span>
                <span className="muted">{progress(g.milestones)}%</span>
              </div>
              <Bar value={progress(g.milestones)} />
            </div>
          ))}
          {data.goals.length === 0 && (
            <div className="empty" style={{ padding: 20 }}><span className="hand">Dream a little bigger</span>Add a goal that takes months, then break it into milestones.</div>
          )}
        </div>
      </motion.section>

      {/* plans */}
      <motion.section variants={rise} className="card span-6">
        <div className="row between">
          <h3 className="card-title"><span className="badge">{student ? <GraduationCap /> : <Briefcase />}</span>{student ? 'Study plans' : 'Work plans'}</h3>
          <Link to="/app/plans" className="btn sm ghost">All plans <ArrowRight size={14} /></Link>
        </div>
        <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
          {plans.map((p) => {
            const left = daysBetween(today, p.end)
            return (
              <Link key={p.id} to={`/app/plans/${p.id}`} className="row" style={{ padding: 12, borderRadius: 14, background: 'var(--accent-soft)', gap: 14 }}>
                <Ring value={progress(p.steps)} size={46} stroke={5} color={`var(--tag-${p.tag})`}><span style={{ fontSize: 11 }}>{progress(p.steps)}</span></Ring>
                <div className="grow"><b style={{ fontSize: 14 }}>{p.title}</b><div className="muted" style={{ fontSize: 12.5 }}>{p.steps.filter((s) => !s.done).length} steps left</div></div>
                <span className="chip" style={{ height: 26 }}>{left < 0 ? 'Ended' : left === 0 ? 'Due today' : `${left}d left`}</span>
              </Link>
            )
          })}
          {plans.length === 0 && (
            <div className="empty" style={{ padding: 20 }}><span className="hand">No plans yet</span>{student ? 'Try an exam countdown or a semester plan.' : 'Try quarterly OKRs or a project launch.'}</div>
          )}
        </div>
      </motion.section>

      {/* roadmaps */}
      <motion.section variants={rise} className="span-12">
        <div className="row between" style={{ margin: '10px 0 14px' }}>
          <h2 className="display" style={{ fontSize: 28 }}>{activeRoadmaps.length ? 'Your roadmaps' : 'Roadmaps for you'}</h2>
          <Link to="/app/roadmaps" className="btn sm ghost"><Map size={14} /> Browse all</Link>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
          {roadmapCards.map((r, i) => {
            const Icon = ROADMAP_ICONS[r.icon]
            const prog = data.roadmaps[r.id]
            const p = prog ? pct(prog.done.length, stepCount(r)) : 0
            return (
              <Link key={r.id} to={`/app/roadmaps/${r.id}`} className="card hover" style={{ overflow: 'hidden', minHeight: 170 }}>
                <div className="row between">
                  <span className="eyebrow">0{i + 1}{prog && <span className="chip accent" style={{ height: 20, marginLeft: 8, fontSize: 10 }}>Started</span>}</span>
                </div>
                <b style={{ display: 'block', fontSize: 17, margin: '10px 0 4px', maxWidth: '70%', lineHeight: 1.25 }}>{r.title}</b>
                <span className="muted" style={{ fontSize: 12.5 }}>{r.duration}</span>
                <div className="display" style={{ fontSize: 30, marginTop: 14 }}>{p}<span className="muted" style={{ fontSize: 13 }}>%</span></div>
                <div style={{ position: 'absolute', right: -24, top: 18, width: 120, height: 120, borderRadius: '50%', background: `color-mix(in srgb, var(--tag-${r.tag}) 22%, transparent)`, display: 'grid', placeItems: 'center' }}>
                  <Icon size={40} color={`var(--tag-${r.tag})`} strokeWidth={1.6} />
                </div>
              </Link>
            )
          })}
        </div>
      </motion.section>
    </motion.div>
  )
}
