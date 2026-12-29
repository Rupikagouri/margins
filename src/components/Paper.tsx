import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Minus, Plus, RotateCcw, RotateCw, Trash2 } from 'lucide-react'
import { useData } from '../lib/store'
import type { PlacedSticker } from '../lib/types'
import { uid } from '../lib/util'
import { STICKERS, StickerArt } from './Stickers'

export function Paper({ pageKey, className = '', style, children }: {
  pageKey?: string; className?: string; style?: CSSProperties; children: ReactNode
}) {
  const { data } = useData()
  return (
    <div className={`paper ${className}`} data-grid={data.prefs.grid} style={style}>
      {children}
      {pageKey && data.prefs.stickers && <StickerLayer pageKey={pageKey} />}
    </div>
  )
}

function StickerLayer({ pageKey }: { pageKey: string }) {
  const { data, update } = useData()
  const placed = data.stickers[pageKey] ?? []
  const layer = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [drag, setDrag] = useState<{ id: string; x: number; y: number; dx: number; dy: number } | null>(null)

  const save = (fn: (list: PlacedSticker[]) => PlacedSticker[]) =>
    update('stickers', (all) => ({ ...all, [pageKey]: fn(all[pageKey] ?? []) }))

  useEffect(() => {
    if (!selected) return
    const off = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('.sticker')) setSelected(null)
    }
    window.addEventListener('pointerdown', off)
    return () => window.removeEventListener('pointerdown', off)
  }, [selected])

  const toFrac = (clientX: number, clientY: number) => {
    const r = layer.current!.getBoundingClientRect()
    return { x: (clientX - r.left) / r.width, y: (clientY - r.top) / r.height }
  }

  return (
    <div className="sticker-layer" ref={layer}>
      <AnimatePresence>
        {placed.map((s) => {
          const live = drag?.id === s.id ? { x: drag.x, y: drag.y } : s
          return (
            <motion.div
              key={s.id}
              className={`sticker ${selected === s.id ? 'selected' : ''}`}
              style={{ left: `${live.x * 100}%`, top: `${live.y * 100}%`, x: '-50%', y: '-50%', zIndex: selected === s.id ? 5 : 1 }}
              initial={{ scale: 0, rotate: s.rot - 40 }}
              animate={{ scale: drag?.id === s.id ? s.scale * 1.08 : s.scale, rotate: s.rot }}
              exit={{ scale: 0, rotate: s.rot + 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('.sticker-tools')) return
                e.currentTarget.setPointerCapture(e.pointerId)
                const p = toFrac(e.clientX, e.clientY)
                setSelected(s.id)
                setDrag({ id: s.id, x: s.x, y: s.y, dx: p.x - s.x, dy: p.y - s.y })
              }}
              onPointerMove={(e) => {
                if (drag?.id !== s.id) return
                const p = toFrac(e.clientX, e.clientY)
                setDrag({ ...drag, x: clamp(p.x - drag.dx), y: clamp(p.y - drag.dy) })
              }}
              onPointerUp={() => {
                if (drag?.id !== s.id) return
                const { x, y } = drag
                setDrag(null)
                if (x !== s.x || y !== s.y) save((l) => l.map((it) => (it.id === s.id ? { ...it, x, y } : it)))
              }}
            >
              <StickerArt kind={s.kind} size={78} />
              {selected === s.id && !drag && (
                <div className="sticker-tools" style={{ transform: `translateX(-50%) rotate(${-s.rot}deg) scale(${1 / s.scale})` }}>
                  <ToolBtn label="Rotate left" onClick={() => save((l) => l.map((it) => (it.id === s.id ? { ...it, rot: it.rot - 15 } : it)))}><RotateCcw size={14} /></ToolBtn>
                  <ToolBtn label="Rotate right" onClick={() => save((l) => l.map((it) => (it.id === s.id ? { ...it, rot: it.rot + 15 } : it)))}><RotateCw size={14} /></ToolBtn>
                  <ToolBtn label="Smaller" onClick={() => save((l) => l.map((it) => (it.id === s.id ? { ...it, scale: Math.max(0.5, it.scale - 0.15) } : it)))}><Minus size={14} /></ToolBtn>
                  <ToolBtn label="Bigger" onClick={() => save((l) => l.map((it) => (it.id === s.id ? { ...it, scale: Math.min(2.2, it.scale + 0.15) } : it)))}><Plus size={14} /></ToolBtn>
                  <ToolBtn label="Remove sticker" onClick={() => { setSelected(null); save((l) => l.filter((it) => it.id !== s.id)) }}><Trash2 size={14} /></ToolBtn>
                </div>
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

const clamp = (v: number) => Math.min(0.98, Math.max(0.02, v))

function ToolBtn({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button aria-label={label} title={label} onPointerDown={(e) => e.stopPropagation()} onClick={onClick}>
      {children}
    </button>
  )
}

/** Sticker picker; drops the chosen sticker near the page margins. */
export function StickerTray({ pageKey, onDone }: { pageKey: string; onDone: () => void }) {
  const { update } = useData()
  const add = (kind: string) => {
    const side = Math.random() < 0.5
    const s: PlacedSticker = {
      id: uid(), kind,
      x: side ? 0.05 + Math.random() * 0.08 : 0.87 + Math.random() * 0.08,
      y: 0.12 + Math.random() * 0.76,
      rot: Math.round((Math.random() - 0.5) * 30), scale: 0.85 + Math.random() * 0.3,
    }
    update('stickers', (all) => ({ ...all, [pageKey]: [...(all[pageKey] ?? []), s] }))
    onDone()
  }
  return (
    <div className="sticker-tray">
      {Object.entries(STICKERS).map(([k, s]) => (
        <button key={k} title={s.name} aria-label={`Add ${s.name} sticker`} onClick={() => add(k)}>
          <StickerArt kind={k} size={44} />
        </button>
      ))}
    </div>
  )
}
