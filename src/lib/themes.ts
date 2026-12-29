// Every theme is a full token set. The first five are drawn from the moodboard;
// the rest use the published hex values of well-known palettes.

export type Ambient = 'meadow' | 'paper' | 'ribbons' | 'stars' | 'dawn' | 'soft'

export interface Theme {
  id: string
  name: string
  source: string
  dark: boolean
  display: 'serif' | 'sans'
  ambient: Ambient
  swatch: string[]
  vars: Record<string, string>
}

const t = (
  id: string,
  name: string,
  source: string,
  opts: { dark: boolean; display: 'serif' | 'sans'; ambient: Ambient },
  v: {
    bg: string; bgGrad: string; panel: string; panelBorder: string; card: string; cardBorder: string
    ink: string; ink2: string; muted: string; line: string
    accent: string; accentInk: string; accentSoft: string; btn: string; btnInk: string
    paper: string; paperLine: string; paperInk: string; tags: string[]
  },
): Theme => ({
  id, name, source, ...opts,
  swatch: [v.bg, v.paper, v.accent, v.btn, ...v.tags.slice(0, 3)],
  vars: {
    '--bg': v.bg, '--bg-grad': v.bgGrad, '--panel': v.panel, '--panel-border': v.panelBorder,
    '--card': v.card, '--card-border': v.cardBorder, '--ink': v.ink, '--ink-2': v.ink2, '--muted': v.muted,
    '--line': v.line, '--accent': v.accent, '--accent-ink': v.accentInk, '--accent-soft': v.accentSoft,
    '--btn': v.btn, '--btn-ink': v.btnInk, '--paper': v.paper, '--paper-line': v.paperLine,
    '--paper-ink': v.paperInk,
    ...Object.fromEntries(v.tags.map((c, i) => [`--tag-${i}`, c])),
    '--font-display': opts.display === 'serif' ? "'Fraunces', Georgia, serif" : "'Plus Jakarta Sans', system-ui, sans-serif",
    '--display-weight': opts.display === 'serif' ? '500' : '800',
    '--display-tracking': opts.display === 'serif' ? '-0.02em' : '-0.04em',
  },
})

export const THEMES: Theme[] = [
  t('meadow', 'Meadow', 'Sage, leaf & river', { dark: false, display: 'sans', ambient: 'meadow' }, {
    bg: '#EEF3E6',
    bgGrad: 'radial-gradient(1200px 700px at 12% 0%, #F7FAF1 0%, transparent 60%), radial-gradient(900px 600px at 100% 100%, #E2ECF2 0%, transparent 55%), linear-gradient(160deg, #F1F6EA 0%, #E4EDD7 100%)',
    panel: 'rgba(250, 252, 246, 0.72)', panelBorder: 'rgba(255, 255, 255, 0.95)',
    card: 'rgba(255, 255, 255, 0.82)', cardBorder: 'rgba(23, 33, 15, 0.06)',
    ink: '#17210F', ink2: '#3C4A31', muted: '#7C8873', line: 'rgba(23, 33, 15, 0.08)',
    accent: '#79B04A', accentInk: '#FFFFFF', accentSoft: '#E3EED3', btn: '#17210F', btnInk: '#FFFFFF',
    paper: '#FBFCF7', paperLine: '#DCE6CC', paperInk: '#1F2A17',
    tags: ['#79B04A', '#5AA9C9', '#E0A458', '#C9765B', '#9A86C9'],
  }),
  t('notebook', 'Graph Notebook', 'Cream paper & pencil', { dark: false, display: 'sans', ambient: 'paper' }, {
    bg: '#C9C0BB',
    bgGrad: 'radial-gradient(1000px 600px at 50% 0%, #D6CEC9 0%, transparent 70%), linear-gradient(180deg, #CCC3BE 0%, #BDB3AE 100%)',
    panel: 'rgba(247, 243, 236, 0.86)', panelBorder: 'rgba(255, 255, 255, 0.7)',
    card: 'rgba(250, 247, 241, 0.92)', cardBorder: 'rgba(43, 39, 36, 0.08)',
    ink: '#2B2724', ink2: '#4D4642', muted: '#8A817B', line: 'rgba(43, 39, 36, 0.1)',
    accent: '#A0785A', accentInk: '#FFFFFF', accentSoft: '#EFE4D6', btn: '#2B2724', btnInk: '#F8F4EC',
    paper: '#F8F4EC', paperLine: '#E4DCCF', paperInk: '#2B2724',
    tags: ['#A0785A', '#E3A39C', '#93A385', '#8DA2B5', '#C9AE72'],
  }),
  t('rose-noir', 'Rosé Noir', 'Black velvet & blush', { dark: true, display: 'serif', ambient: 'ribbons' }, {
    bg: '#0E0B0C',
    bgGrad: 'radial-gradient(900px 600px at 85% 10%, rgba(244, 179, 194, 0.16) 0%, transparent 60%), radial-gradient(700px 500px at 0% 100%, rgba(244, 179, 194, 0.10) 0%, transparent 60%), #0E0B0C',
    panel: 'rgba(26, 20, 22, 0.74)', panelBorder: 'rgba(244, 179, 194, 0.22)',
    card: 'rgba(242, 230, 230, 0.055)', cardBorder: 'rgba(244, 179, 194, 0.14)',
    ink: '#F6E9EA', ink2: '#D9C4C7', muted: '#9C8A8D', line: 'rgba(244, 179, 194, 0.12)',
    accent: '#F4B3C2', accentInk: '#2A1A1E', accentSoft: 'rgba(244, 179, 194, 0.14)', btn: '#F4B3C2', btnInk: '#2A1A1E',
    paper: '#EFE4E3', paperLine: '#E0CDCE', paperInk: '#2A1F21',
    tags: ['#F4B3C2', '#E8C9A8', '#C7A6D9', '#A8C5D9', '#D98FA0'],
  }),
  t('starfield', 'Starfield', 'Indigo night & comet light', { dark: true, display: 'serif', ambient: 'stars' }, {
    bg: '#14113A',
    bgGrad: 'radial-gradient(1200px 500px at 50% -10%, #6F5BC4 0%, transparent 60%), linear-gradient(180deg, #2A2370 0%, #17134A 45%, #100D33 100%)',
    panel: 'rgba(24, 20, 64, 0.62)', panelBorder: 'rgba(201, 184, 255, 0.28)',
    card: 'rgba(255, 255, 255, 0.05)', cardBorder: 'rgba(201, 184, 255, 0.18)',
    ink: '#EFEAFF', ink2: '#CFC6F5', muted: '#8F86BF', line: 'rgba(201, 184, 255, 0.14)',
    accent: '#B9A6FF', accentInk: '#1B1648', accentSoft: 'rgba(185, 166, 255, 0.16)', btn: '#E9E1FF', btnInk: '#1B1648',
    paper: 'rgba(28, 24, 74, 0.86)', paperLine: 'rgba(185, 166, 255, 0.13)', paperInk: '#EFEAFF',
    tags: ['#B9A6FF', '#7FD4FF', '#FFC7EC', '#FFE29A', '#8EF0C6'],
  }),
  t('dawn', 'Dawn Arch', 'Lavender sky & rose cream', { dark: false, display: 'serif', ambient: 'dawn' }, {
    bg: '#F3E8E4',
    bgGrad: 'linear-gradient(180deg, #B4AED3 0%, #D9BACB 34%, #F1D3D3 58%, #FBF5EC 100%)',
    panel: 'rgba(252, 248, 241, 0.8)', panelBorder: 'rgba(233, 201, 207, 0.9)',
    card: 'rgba(255, 252, 246, 0.86)', cardBorder: 'rgba(149, 144, 192, 0.18)',
    ink: '#3D3864', ink2: '#5D5888', muted: '#9A95B8', line: 'rgba(61, 56, 100, 0.1)',
    accent: '#9590C0', accentInk: '#FFFFFF', accentSoft: '#ECE9F6', btn: '#8F8ABA', btnInk: '#FFFFFF',
    paper: '#FCF8F0', paperLine: '#EEDCDE', paperInk: '#3D3864',
    tags: ['#E9A9B6', '#9590C0', '#F0C29A', '#A9C8C0', '#C7A0C9'],
  }),
  t('latte', 'Catppuccin Latte', 'Catppuccin palette', { dark: false, display: 'sans', ambient: 'soft' }, {
    bg: '#EFF1F5',
    bgGrad: 'radial-gradient(900px 600px at 90% 0%, rgba(136, 57, 239, 0.08) 0%, transparent 60%), linear-gradient(180deg, #EFF1F5 0%, #E6E9EF 100%)',
    panel: 'rgba(230, 233, 239, 0.8)', panelBorder: '#DCE0E8',
    card: 'rgba(255, 255, 255, 0.66)', cardBorder: '#DCE0E8',
    ink: '#4C4F69', ink2: '#5C5F77', muted: '#8C8FA1', line: '#CCD0DA',
    accent: '#8839EF', accentInk: '#EFF1F5', accentSoft: 'rgba(136, 57, 239, 0.1)', btn: '#4C4F69', btnInk: '#EFF1F5',
    paper: '#FFFFFF', paperLine: '#DCE0E8', paperInk: '#4C4F69',
    tags: ['#8839EF', '#EA76CB', '#40A02B', '#FE640B', '#1E66F5'],
  }),
  t('mocha', 'Catppuccin Mocha', 'Catppuccin palette', { dark: true, display: 'sans', ambient: 'soft' }, {
    bg: '#1E1E2E',
    bgGrad: 'radial-gradient(900px 600px at 90% 0%, rgba(203, 166, 247, 0.1) 0%, transparent 60%), linear-gradient(180deg, #1E1E2E 0%, #181825 100%)',
    panel: 'rgba(24, 24, 37, 0.78)', panelBorder: '#313244',
    card: 'rgba(49, 50, 68, 0.5)', cardBorder: '#313244',
    ink: '#CDD6F4', ink2: '#BAC2DE', muted: '#7F849C', line: '#313244',
    accent: '#CBA6F7', accentInk: '#1E1E2E', accentSoft: 'rgba(203, 166, 247, 0.14)', btn: '#CDD6F4', btnInk: '#1E1E2E',
    paper: '#181825', paperLine: '#313244', paperInk: '#CDD6F4',
    tags: ['#CBA6F7', '#F5C2E7', '#A6E3A1', '#FAB387', '#89B4FA'],
  }),
  t('rose-pine-dawn', 'Rosé Pine Dawn', 'Rosé Pine palette', { dark: false, display: 'serif', ambient: 'soft' }, {
    bg: '#FAF4ED',
    bgGrad: 'radial-gradient(900px 600px at 0% 0%, rgba(215, 130, 126, 0.1) 0%, transparent 60%), linear-gradient(180deg, #FAF4ED 0%, #F2E9E1 100%)',
    panel: 'rgba(255, 250, 243, 0.8)', panelBorder: '#F2E9E1',
    card: 'rgba(255, 250, 243, 0.9)', cardBorder: '#DFDAD9',
    ink: '#575279', ink2: '#797593', muted: '#9893A5', line: '#DFDAD9',
    accent: '#D7827E', accentInk: '#FFFAF3', accentSoft: 'rgba(215, 130, 126, 0.14)', btn: '#575279', btnInk: '#FAF4ED',
    paper: '#FFFAF3', paperLine: '#F2E9E1', paperInk: '#575279',
    tags: ['#B4637A', '#EA9D34', '#286983', '#56949F', '#907AA9'],
  }),
  t('nord', 'Nord', 'Nord palette', { dark: true, display: 'sans', ambient: 'soft' }, {
    bg: '#2E3440',
    bgGrad: 'radial-gradient(900px 600px at 100% 0%, rgba(136, 192, 208, 0.12) 0%, transparent 60%), linear-gradient(180deg, #2E3440 0%, #2B303B 100%)',
    panel: 'rgba(59, 66, 82, 0.7)', panelBorder: '#434C5E',
    card: 'rgba(67, 76, 94, 0.5)', cardBorder: '#434C5E',
    ink: '#ECEFF4', ink2: '#D8DEE9', muted: 'rgba(216, 222, 233, 0.55)', line: '#434C5E',
    accent: '#88C0D0', accentInk: '#2E3440', accentSoft: 'rgba(136, 192, 208, 0.15)', btn: '#ECEFF4', btnInk: '#2E3440',
    paper: '#3B4252', paperLine: '#434C5E', paperInk: '#ECEFF4',
    tags: ['#88C0D0', '#A3BE8C', '#EBCB8B', '#D08770', '#B48EAD'],
  }),
  t('gruvbox', 'Gruvbox Light', 'Gruvbox palette', { dark: false, display: 'sans', ambient: 'soft' }, {
    bg: '#FBF1C7',
    bgGrad: 'radial-gradient(900px 600px at 100% 0%, rgba(214, 93, 14, 0.08) 0%, transparent 60%), linear-gradient(180deg, #FBF1C7 0%, #F2E5BC 100%)',
    panel: 'rgba(242, 229, 188, 0.75)', panelBorder: '#EBDBB2',
    card: 'rgba(251, 241, 199, 0.85)', cardBorder: '#D5C4A1',
    ink: '#3C3836', ink2: '#504945', muted: '#7C6F64', line: '#D5C4A1',
    accent: '#D65D0E', accentInk: '#FBF1C7', accentSoft: 'rgba(214, 93, 14, 0.12)', btn: '#3C3836', btnInk: '#FBF1C7',
    paper: '#F9F5D7', paperLine: '#EBDBB2', paperInk: '#3C3836',
    tags: ['#CC241D', '#98971A', '#D79921', '#458588', '#B16286'],
  }),
]

export const getTheme = (id?: string) => THEMES.find((x) => x.id === id) ?? THEMES[0]

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  for (const [k, v] of Object.entries(theme.vars)) root.style.setProperty(k, v)
  root.dataset.theme = theme.id
  root.dataset.dark = String(theme.dark)
  root.style.colorScheme = theme.dark ? 'dark' : 'light'
  try { localStorage.setItem('margins.theme', theme.id) } catch { /* private mode */ }
}

export const GRIDS = [
  { id: 'graph', name: 'Graph' },
  { id: 'dots', name: 'Dots' },
  { id: 'ruled', name: 'Ruled' },
  { id: 'fine', name: 'Fine graph' },
  { id: 'plain', name: 'Plain' },
] as const

export type GridId = (typeof GRIDS)[number]['id']
