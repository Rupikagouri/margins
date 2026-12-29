import { useMemo } from 'react'
import type { Theme } from '../lib/themes'

// Deterministic pseudo-random so the sky doesn't reshuffle on every render.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

function Stars({ count, sparkles = 0, comets = 0 }: { count: number; sparkles?: number; comets?: number }) {
  const stars = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: rand(i) * 100, top: rand(i + 500) * 85, size: 1 + rand(i + 900) * 2.2,
    dur: 2.5 + rand(i + 1300) * 4, delay: rand(i + 1700) * 5,
  })), [count])
  return (
    <>
      {stars.map((s, i) => (
        <span key={i} className="star-dot" style={{
          left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size,
          animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s`,
        }} />
      ))}
      {Array.from({ length: sparkles }, (_, i) => (
        <svg key={`s${i}`} className="sparkle4" width={10 + rand(i + 40) * 14} viewBox="0 0 20 20" style={{
          left: `${rand(i + 60) * 100}%`, top: `${rand(i + 80) * 70}%`,
          animationDuration: `${3 + rand(i + 20) * 3}s`, animationDelay: `${rand(i + 10) * 4}s`,
        }}>
          <path d="M10 0c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10z" fill="currentColor" />
        </svg>
      ))}
      {Array.from({ length: comets }, (_, i) => (
        <span key={`c${i}`} className="comet" style={{
          left: `${rand(i + 7) * 70}%`, top: `${rand(i + 3) * 40}%`, animationDelay: `${i * 2.3 + rand(i) * 2}s`,
        }} />
      ))}
    </>
  )
}

export function Ambient({ theme }: { theme: Theme }) {
  const tag = (i: number) => `var(--tag-${i})`
  switch (theme.ambient) {
    case 'meadow':
      return (
        <div className="ambient" aria-hidden>
          <div className="blob" style={{ width: 520, height: 520, left: '-8%', top: '-10%', background: '#CFE3B4' }} />
          <div className="blob" style={{ width: 460, height: 460, right: '-6%', bottom: '-12%', background: '#CFE4EE', animationDelay: '-8s' }} />
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} className="leaf-fall" width={18 + i * 3} viewBox="0 0 40 40" style={{
              left: `${10 + i * 19}%`, animationDuration: `${18 + i * 5}s`, animationDelay: `${-i * 6}s`,
            }}>
              <path d="M6 34C4 18 14 6 34 6c1 18-10 28-28 28z" fill="#A8C98A" />
            </svg>
          ))}
        </div>
      )
    case 'stars':
      return (
        <div className="ambient" aria-hidden>
          <Stars count={90} sparkles={10} comets={3} />
          <svg className="cloudbank" viewBox="0 0 1200 220" preserveAspectRatio="none">
            <path d="M0 140c60-50 140-60 200-20 40-60 140-70 190-10 50-50 150-40 180 20 60-40 150-30 190 20 50-50 140-50 190 0 60-40 160-40 250 10v60H0z" fill="#B7A4EE" opacity="0.35" />
            <path d="M0 170c80-40 160-40 220 0 60-50 160-40 200 10 70-40 160-30 210 10 60-40 170-30 220 10 50-30 140-30 210 0 60-20 100-20 140 0v20H0z" fill="#E4D8FF" opacity="0.4" />
          </svg>
        </div>
      )
    case 'ribbons':
      return (
        <div className="ambient" aria-hidden>
          <svg className="ribbon" viewBox="0 0 1000 1000" preserveAspectRatio="none" style={{ filter: 'drop-shadow(0 0 8px #F4B3C2)' }}>
            <path d="M-50 820C200 700 120 420 380 360S760 520 1050 160" strokeWidth="1.4" opacity="0.5" />
            <path d="M-50 860C220 760 160 460 420 400S800 560 1050 220" strokeWidth="0.8" opacity="0.35" />
            <path d="M-50 820C200 700 120 420 380 360S760 520 1050 160" strokeWidth="3" className="flow" opacity="0.9" />
            <path d="M1050 900C800 820 860 600 640 560S220 640 -50 300" strokeWidth="1" opacity="0.3" />
            <path d="M1050 900C800 820 860 600 640 560S220 640 -50 300" strokeWidth="2.5" className="flow" opacity="0.7" style={{ animationDelay: '-4s' }} />
          </svg>
          <Stars count={40} />
        </div>
      )
    case 'dawn':
      return (
        <div className="ambient" aria-hidden>
          <Stars count={18} sparkles={14} />
        </div>
      )
    case 'paper':
      return null
    default:
      return (
        <div className="ambient" aria-hidden>
          <div className="blob" style={{ width: 480, height: 480, right: '-8%', top: '-12%', background: tag(0), opacity: 0.16 }} />
          <div className="blob" style={{ width: 420, height: 420, left: '-8%', bottom: '-10%', background: tag(4), opacity: 0.12, animationDelay: '-10s' }} />
        </div>
      )
  }
}
