import type { ReactElement } from 'react'

// Original hand-drawn-style stickers. 100×100 viewBox, dark pencil outline, pastel fills.
// The white die-cut edge comes from the .sticker CSS filter.

const S = { stroke: '#3B3533', strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const face = (cx: number, cy: number, w = 9, blush = true) => (
  <g>
    <circle cx={cx - w} cy={cy} r={2.4} fill="#3B3533" />
    <circle cx={cx + w} cy={cy} r={2.4} fill="#3B3533" />
    <path d={`M${cx - 3} ${cy + 4} q3 3 6 0`} fill="none" {...S} strokeWidth={2.4} />
    {blush && (
      <>
        <ellipse cx={cx - w - 5} cy={cy + 5} rx={3.6} ry={2.2} fill="#F4A9B4" opacity={0.8} />
        <ellipse cx={cx + w + 5} cy={cy + 5} rx={3.6} ry={2.2} fill="#F4A9B4" opacity={0.8} />
      </>
    )}
  </g>
)

export const STICKERS: Record<string, { name: string; art: ReactElement }> = {
  cloud: {
    name: 'Cloud',
    art: (
      <g>
        <path d="M24 72c-10 0-16-7-16-15s7-15 15-14c2-11 11-18 22-17 9 0 16 6 19 13 2-1 4-1 6-1 10 0 18 8 18 18s-8 16-18 16z" fill="#FFFFFF" {...S} />
        {face(50, 56, 8)}
      </g>
    ),
  },
  flower: {
    name: 'Flower',
    art: (
      <g>
        <path d="M50 58c0 14-2 24-6 34" fill="none" {...S} />
        <path d="M47 80c-8-1-14-6-16-12 8 0 13 4 16 12z" fill="#B9D39A" {...S} />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={50} cy={22} rx={11} ry={14} fill="#F6C9CF" {...S} transform={`rotate(${a} 50 38)`} />
        ))}
        <circle cx={50} cy={38} r={9} fill="#F7D774" {...S} />
      </g>
    ),
  },
  sprout: {
    name: 'Sprout pot',
    art: (
      <g>
        <path d="M50 52V30" fill="none" {...S} />
        <path d="M50 36c-4-12-16-16-26-12 2 11 14 17 26 12z" fill="#A8C98A" {...S} />
        <path d="M50 30c3-12 15-17 26-13-2 12-14 18-26 13z" fill="#B9D39A" {...S} />
        <path d="M26 52h48l-6 36H32z" fill="#E2A37E" {...S} />
        <path d="M24 52h52v8H24z" fill="#EBB592" {...S} />
      </g>
    ),
  },
  leaf: {
    name: 'Leaf',
    art: (
      <g>
        <path d="M22 80C18 46 40 20 80 18c2 38-22 62-58 62z" fill="#B9D39A" {...S} />
        <path d="M22 80c14-16 30-34 50-52M40 62l-2-14M50 52l12 0M58 42l-1-10" fill="none" {...S} strokeWidth={2.6} />
      </g>
    ),
  },
  star: {
    name: 'Star',
    art: (
      <g>
        <path d="M50 12l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill="#F9DC7A" {...S} />
        {face(50, 48, 7)}
      </g>
    ),
  },
  moon: {
    name: 'Moon',
    art: (
      <g>
        <path d="M62 14a36 36 0 1 0 24 50A30 30 0 0 1 62 14z" fill="#F3E3A6" {...S} />
        <path d="M34 54q4 4 8 0M50 62q4 4 8 0" fill="none" {...S} strokeWidth={2.4} />
        <ellipse cx={34} cy={64} rx={3.6} ry={2.2} fill="#F4A9B4" opacity={0.8} />
        <path d="M80 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFE9A8" {...S} strokeWidth={2} />
      </g>
    ),
  },
  heart: {
    name: 'Heart',
    art: (
      <g>
        <path d="M50 86C22 66 12 52 14 36c2-12 12-20 22-20 7 0 11 4 14 9 3-5 7-9 14-9 10 0 20 8 22 20 2 16-8 30-36 50z" fill="#F2A5B2" {...S} />
        {face(50, 46, 9)}
      </g>
    ),
  },
  coffee: {
    name: 'Coffee',
    art: (
      <g>
        <path d="M38 22c-3 4 3 7 0 11M50 18c-3 4 3 7 0 11M62 22c-3 4 3 7 0 11" fill="none" {...S} strokeWidth={2.6} />
        <path d="M70 48h6c6 0 9 4 9 9s-4 10-10 10h-6" fill="none" {...S} />
        <path d="M20 40h52l-5 40c-1 5-4 8-9 8H34c-5 0-8-3-9-8z" fill="#E9D8C4" {...S} />
        {face(46, 60, 8)}
      </g>
    ),
  },
  cat: {
    name: 'Cat',
    art: (
      <g>
        <path d="M20 40L22 12l20 16h16l20-16 2 28c6 8 6 22-2 32-8 9-18 12-28 12S30 81 22 72c-8-10-8-24-2-32z" fill="#F2D3B3" {...S} />
        <path d="M28 22l2 9M72 22l-2 9" fill="none" {...S} strokeWidth={2.4} />
        {face(50, 54, 10)}
        <path d="M12 56h12M13 64l11-3M88 56H76M87 64l-11-3" fill="none" {...S} strokeWidth={2} />
      </g>
    ),
  },
  bunny: {
    name: 'Bunny',
    art: (
      <g>
        <ellipse cx={36} cy={26} rx={8} ry={20} fill="#FFFFFF" {...S} />
        <ellipse cx={64} cy={26} rx={8} ry={20} fill="#FFFFFF" {...S} />
        <ellipse cx={36} cy={27} rx={3} ry={12} fill="#F6C1C9" />
        <ellipse cx={64} cy={27} rx={3} ry={12} fill="#F6C1C9" />
        <ellipse cx={50} cy={64} rx={30} ry={24} fill="#FFFFFF" {...S} />
        {face(50, 62, 10)}
      </g>
    ),
  },
  bear: {
    name: 'Bear',
    art: (
      <g>
        <circle cx={26} cy={28} r={11} fill="#D9B48F" {...S} />
        <circle cx={74} cy={28} r={11} fill="#D9B48F" {...S} />
        <circle cx={50} cy={56} r={32} fill="#D9B48F" {...S} />
        <ellipse cx={50} cy={66} rx={13} ry={10} fill="#F1DEC8" {...S} strokeWidth={2.6} />
        <circle cx={38} cy={50} r={2.6} fill="#3B3533" />
        <circle cx={62} cy={50} r={2.6} fill="#3B3533" />
        <ellipse cx={50} cy={62} rx={4} ry={3} fill="#3B3533" />
        <path d="M46 68q4 3 8 0" fill="none" {...S} strokeWidth={2.2} />
      </g>
    ),
  },
  sparkle: {
    name: 'Sparkles',
    art: (
      <g>
        <path d="M42 14c3 18 8 23 26 26-18 3-23 8-26 26-3-18-8-23-26-26 18-3 23-8 26-26z" fill="#FFE9A8" {...S} />
        <path d="M74 56c2 10 5 13 14 14-9 2-12 5-14 14-2-9-5-12-14-14 9-1 12-4 14-14z" fill="#F6C9CF" {...S} />
        <circle cx={24} cy={78} r={4} fill="#C9C1F0" {...S} strokeWidth={2.4} />
      </g>
    ),
  },
  mushroom: {
    name: 'Mushroom',
    art: (
      <g>
        <path d="M38 54h24l3 28c0 4-3 6-7 6H42c-4 0-7-2-7-6z" fill="#F6EBDD" {...S} />
        <path d="M12 54c0-22 17-38 38-38s38 16 38 38z" fill="#E98C83" {...S} />
        <circle cx={34} cy={36} r={5} fill="#FFFFFF" />
        <circle cx={58} cy={28} r={4} fill="#FFFFFF" />
        <circle cx={70} cy={44} r={5} fill="#FFFFFF" />
        <circle cx={44} cy={68} r={2} fill="#3B3533" />
        <circle cx={56} cy={68} r={2} fill="#3B3533" />
      </g>
    ),
  },
  sun: {
    name: 'Sun',
    art: (
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="M50 6v12" {...S} transform={`rotate(${i * 45} 50 50)`} />
        ))}
        <circle cx={50} cy={50} r={24} fill="#FFD66B" {...S} />
        {face(50, 50, 8)}
      </g>
    ),
  },
  book: {
    name: 'Book',
    art: (
      <g>
        <path d="M10 26c14-4 28-2 40 6v54c-12-8-26-10-40-6z" fill="#FFFFFF" {...S} />
        <path d="M90 26c-14-4-28-2-40 6v54c12-8 26-10 40-6z" fill="#FFFFFF" {...S} />
        <path d="M8 80v6c14-4 28-2 42 6 14-8 28-10 42-6v-6" fill="none" stroke="#9FB8D9" strokeWidth={5} strokeLinecap="round" />
        <path d="M20 40c8-1 16 0 22 4M20 52c8-1 16 0 22 4M58 44c6-4 14-5 22-4M58 56c6-4 14-5 22-4" fill="none" {...S} strokeWidth={2} />
      </g>
    ),
  },
  pencil: {
    name: 'Pencil',
    art: (
      <g transform="rotate(-38 50 50)">
        <path d="M26 40h52v20H26z" fill="#F7C96B" {...S} />
        <path d="M78 40h10v20H78z" fill="#F2A5B2" {...S} />
        <path d="M26 40L8 50l18 10z" fill="#F3E3C8" {...S} />
        <path d="M8 50l7-4v8z" fill="#3B3533" />
        <path d="M26 50h52" fill="none" {...S} strokeWidth={2} />
      </g>
    ),
  },
  rainbow: {
    name: 'Rainbow',
    art: (
      <g>
        <path d="M10 70a40 40 0 0 1 80 0" fill="none" stroke="#3B3533" strokeWidth={22} strokeLinecap="round" />
        <path d="M10 70a40 40 0 0 1 80 0" fill="none" stroke="#F2A5B2" strokeWidth={16} strokeLinecap="round" />
        <path d="M22 70a28 28 0 0 1 56 0" fill="none" stroke="#F9DC7A" strokeWidth={9} />
        <path d="M31 70a19 19 0 0 1 38 0" fill="none" stroke="#B9D39A" strokeWidth={9} />
        <path d="M40 70a10 10 0 0 1 20 0" fill="none" stroke="#A8C8E8" strokeWidth={9} />
        <path d="M8 76c-4-8 4-14 10-10 4-6 14-4 14 4 6 0 8 8 2 10H10z" fill="#FFFFFF" {...S} />
        <path d="M92 76c4-8-4-14-10-10-4-6-14-4-14 4-6 0-8 8-2 10h24z" fill="#FFFFFF" {...S} />
      </g>
    ),
  },
  ghost: {
    name: 'Ghost',
    art: (
      <g>
        <path d="M22 86V44c0-17 12-30 28-30s28 13 28 30v42l-9-7-9 7-10-7-10 7-9-7z" fill="#FFFFFF" {...S} />
        {face(50, 46, 9)}
      </g>
    ),
  },
  clover: {
    name: 'Clover',
    art: (
      <g>
        <path d="M50 52c4 14 10 26 22 36" fill="none" {...S} />
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M50 50c-14-2-22-10-20-20 2-8 12-10 20 0 8-10 18-8 20 0 2 10-6 18-20 20z" fill="#BFD9A0" {...S} transform={`rotate(${a} 50 50) translate(0 -14)`} />
        ))}
        <circle cx={50} cy={50} r={3} fill="#3B3533" />
      </g>
    ),
  },
  cherry: {
    name: 'Cherries',
    art: (
      <g>
        <path d="M34 62c4-20 10-34 26-46M66 64c-2-18-2-32-6-48" fill="none" {...S} />
        <path d="M60 16c8-6 20-4 24 4-10 4-18 2-24-4z" fill="#A8C98A" {...S} />
        <circle cx={32} cy={70} r={15} fill="#E9737A" {...S} />
        <circle cx={68} cy={72} r={15} fill="#E9737A" {...S} />
        <path d="M26 64q3-4 7-3M62 66q3-4 7-3" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
      </g>
    ),
  },
}

export function StickerArt({ kind, size = 72 }: { kind: string; size?: number }) {
  const s = STICKERS[kind]
  if (!s) return null
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="sticker-art" aria-label={s.name}>
      {s.art}
    </svg>
  )
}
