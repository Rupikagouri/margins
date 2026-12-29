import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { THEMES, type Theme } from '../lib/themes'

/** A miniature of the app painted with the theme's own tokens. */
function Mini({ theme }: { theme: Theme }) {
  const v = theme.vars
  return (
    <div className="theme-preview" style={{ background: v['--bg'], backgroundImage: v['--bg-grad'] }}>
      <div style={{ display: 'flex', gap: 6, height: '100%', background: v['--panel'], border: `1px solid ${v['--panel-border']}`, borderRadius: 12, padding: 7 }}>
        <div style={{ width: 12, display: 'grid', alignContent: 'start', gap: 5 }}>
          <i style={{ height: 12, borderRadius: 4, background: v['--accent'] }} />
          {[0, 1, 2].map((i) => <i key={i} style={{ height: 8, borderRadius: 3, background: i === 0 ? v['--btn'] : v['--line'] }} />)}
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 6 }}>
          <div style={{
            borderRadius: 7, background: v['--paper'], padding: 6, display: 'grid', alignContent: 'start', gap: 5,
            backgroundImage: `linear-gradient(${v['--paper-line']} 1px, transparent 1px), linear-gradient(90deg, ${v['--paper-line']} 1px, transparent 1px)`,
            backgroundSize: '8px 8px',
          }}>
            <i style={{ width: '60%', height: 5, borderRadius: 3, background: v['--paper-ink'], opacity: 0.8 }} />
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <i style={{ width: 6, height: 6, borderRadius: 2, border: `1.2px solid ${v['--paper-ink']}`, opacity: 0.7 }} />
                <i style={{ flex: 1, height: 3, borderRadius: 2, background: v[`--tag-${i}`] }} />
              </span>
            ))}
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ borderRadius: 7, background: v['--card'], border: `1px solid ${v['--card-border']}`, display: 'grid', placeItems: 'center' }}>
              <i style={{ width: 18, height: 18, borderRadius: '50%', border: `3px solid ${v['--accent']}`, borderRightColor: v['--accent-soft'] }} />
            </div>
            <div style={{ borderRadius: 7, background: v['--btn'] }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function ThemeCards({ value, onChange, strip = false }: { value: string; onChange: (id: string) => void; strip?: boolean }) {
  return (
    <div className={strip ? 'theme-strip' : 'grid g-cards'} style={strip ? undefined : { gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))' }}>
      {THEMES.map((th, i) => (
        <motion.button key={th.id} className={`theme-card ${value === th.id ? 'on' : ''}`} style={strip ? undefined : { width: 'auto' }}
          onClick={() => onChange(th.id)} aria-pressed={value === th.id}
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
          <Mini theme={th} />
          <div className="theme-meta">
            <div className="row between">
              <b>{th.name}</b>
              {value === th.id && <Check size={16} color="var(--accent)" />}
            </div>
            <span>{th.source}</span>
            <div className="swatches">{th.swatch.map((c, j) => <i key={j} style={{ background: c }} title={c} />)}</div>
          </div>
        </motion.button>
      ))}
    </div>
  )
}
