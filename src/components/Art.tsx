// Original decorative line art for AstroMaya. Purely visual: all hidden from screen readers.

const GOLD = '#F4C95D'
const SUN = '#FFE6A0'
const PINK = '#E99BB8'
const GLOW = '#F5C6D5'

interface Props {
  className?: string
}

export function Lotus({ className = 'h-8 w-8' }: Props) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 6c7 8 9 17 0 30C23 23 25 14 32 6z" />
      <path d="M30 37C18 36 12 28 12 16c10 1 16 7 18 21zM34 37c12-1 18-9 18-21-10 1-16 7-18 21z" />
      <path d="M29 41C18 45 8 40 4 30c7-3 16-1 25 11zM35 41c11 4 21-1 25-11-7-3-16-1-25 11z" />
    </svg>
  )
}

export function LotusBloom({ className = '' }: Props) {
  const petals = [-72, -46, -22, 22, 46, 72, 0]
  return (
    <svg viewBox="0 0 160 100" className={`pointer-events-none ${className}`} aria-hidden="true">
      {petals.map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 80 92)`}
          d="M80 92C62 70 62 40 80 18c18 22 18 52 0 74z"
          fill={PINK}
          fillOpacity={a === 0 ? 0.95 : 0.62}
          stroke={GLOW}
          strokeWidth="1"
        />
      ))}
      <path d="M38 92q42 12 84 0" fill="none" stroke={GOLD} strokeWidth="1.5" />
    </svg>
  )
}

// The twelve signs drawn as line art in a 24 x 24 box, so no phone swaps them for coloured emoji.
const SIGNS = [
  'M12 20V10c0-7-8-8-8-2M12 10c0-7 8-8 8-2',
  'M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM5 3c1 8 13 8 14 0',
  'M5 3c4 3 10 3 14 0M5 21c4-3 10-3 14 0M9 5v14M15 5v14',
  'M4 9c2-6 12-6 16-2M20 15c-2 6-12 6-16 2M7 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  'M7 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM10 13C6 7 9 3 13 3s6 4 4 8-4 10 3 9',
  'M3 5c3 0 3 2 3 5v9M6 8c0-4 5-4 5 0v11M11 8c0-4 5-4 5 0v9c0 3 2 4 5 4M16 14c5-4 7 3-3 8',
  'M3 20h18M3 16h6c-6-12 12-12 6 0h6',
  'M3 5c3 0 3 2 3 5v9M6 8c0-4 5-4 5 0v11M11 8c0-4 5-4 5 0v9c0 3 2 3 5 3M19 19l3 3-3 3',
  'M5 19L19 5M10 5h9v9M7 11l6 6',
  'M3 5c3 1 4 4 4 12M7 9c2-6 7-5 7 1v6c0 5-3 6-5 5M14 15c3-4 7-2 7 1s-4 5-7 0',
  'M3 10l4-3 4 3 4-3 4 3 2-1M3 17l4-3 4 3 4-3 4 3 2-1',
  'M5 3c6 5 6 13 0 18M19 3c-6 5-6 13 0 18M3 12h18',
]

export function ZodiacWheel({ className = '' }: Props) {
  const point = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180
    return [150 + r * Math.cos(rad), 150 + r * Math.sin(rad)]
  }
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="am-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE6A0" />
          <stop offset="50%" stopColor="#F4C95D" />
          <stop offset="100%" stopColor="#DDAA35" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r="147" fill="url(#am-gold)" stroke={GLOW} strokeWidth="2" />
      <circle cx="150" cy="150" r="104" fill="#092B32" stroke="#DDAA35" strokeWidth="3" />
      <circle cx="150" cy="150" r="106" fill="none" stroke={GOLD} strokeOpacity="0.8" />
      <circle cx="150" cy="150" r="82" fill="none" stroke={GOLD} strokeOpacity="0.7" />
      <g className="wheel-turn">
      {SIGNS.map((sign, i) => {
        const [x1, y1] = point(i * 30 + 15, 82)
        const [x2, y2] = point(i * 30 + 15, 146)
        const [tx, ty] = point(i * 30, 126)
        return (
          <g key={sign}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#092B32" strokeOpacity="0.55" strokeWidth="1.5" />
            <path d={sign} transform={`translate(${tx - 11} ${ty - 11}) scale(0.92)`} fill="none" stroke="#092B32" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )
      })}
      </g>
      <g className="moon-glow">
        <circle cx="150" cy="150" r="66" fill={SUN} fillOpacity="0.14" />
        <circle cx="150" cy="150" r="48" fill={SUN} fillOpacity="0.16" />
      </g>
      <path d="M168 100a54 54 0 1 0 28 84 46 46 0 1 1-28-84z" fill={SUN} />
    </svg>
  )
}

export function TarotCards({ className = '' }: Props) {
  const card = (rotate: number, x: number, symbol: 'star' | 'sun' | 'moon', y = 30) => (
    <g transform={`translate(${x} ${y}) rotate(${rotate} 45 75)`}>
      <rect width="90" height="150" rx="9" fill="#FFF8EC" stroke={GOLD} strokeWidth="4" />
      <rect x="7" y="7" width="76" height="136" rx="5" fill="#16434A" stroke={GOLD} />
      {symbol === 'sun' && (
        <g stroke={SUN} strokeWidth="2.5" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="45" y1="43" x2="45" y2="52" transform={`rotate(${i * 30} 45 75)`} />
          ))}
          <circle cx="45" cy="75" r="16" fill={SUN} stroke="none" />
        </g>
      )}
      {symbol === 'moon' && <path d="M54 50a26 26 0 1 0 14 40 22 22 0 1 1-14-40z" fill={SUN} />}
      {symbol === 'star' && <path d="M45 45l7 23 23 7-23 7-7 23-7-23-23-7 23-7z" fill={SUN} />}
      <circle cx="22" cy="24" r="2" fill={GLOW} />
      <circle cx="68" cy="124" r="2" fill={GLOW} />
    </g>
  )
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden="true">
      <circle cx="150" cy="105" r="100" fill="none" stroke={GOLD} strokeOpacity="0.35" />
      {card(-13, 40, 'star', 40)}
      {card(13, 170, 'moon', 40)}
      {card(0, 105, 'sun', 22)}
    </svg>
  )
}

export function Meditation({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden="true">
      <circle cx="252" cy="44" r="24" fill="#B5D6C8" fillOpacity="0.55" />
      <circle cx="261" cy="38" r="22" fill="#092B32" />
      {[46, 66, 86].map((r) => (
        <circle key={r} cx="150" cy="92" r={r} fill="none" stroke={GOLD} strokeOpacity={0.75 - r / 160} />
      ))}
      <circle cx="150" cy="92" r="40" fill={SUN} fillOpacity="0.16" />
      <g fill="#061F25" stroke={PINK} strokeWidth="1.6" strokeLinejoin="round">
        <circle cx="150" cy="90" r="20" />
        <path d="M150 112c-24 0-34 14-38 36l-14 36c-2 6 2 10 8 8l24-22 4 30h32l4-30 24 22c6 2 10-2 8-8l-14-36c-4-22-14-36-38-36z" />
        <path d="M150 182c-30 0-78 14-84 28-3 10 16 14 40 10 16-3 30-6 44-6s28 3 44 6c24 4 43 0 40-10-6-14-54-28-84-28z" />
      </g>
      <path d="M40 232c30-14 62 2 110-4s84-12 112 6c-30 18-200 20-222-2z" fill={PINK} fillOpacity="0.35" />
    </svg>
  )
}

export function Planet({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 200 130" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="am-planet" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#B5D6C8" />
          <stop offset="55%" stopColor="#1F6B70" />
          <stop offset="100%" stopColor="#061F25" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="65" r="42" fill="url(#am-planet)" />
      <g transform="rotate(-18 100 65)" fill="none">
        <path d="M22 65a78 20 0 0 0 156 0" stroke={PINK} strokeWidth="5" />
        <path d="M32 72a70 16 0 0 0 136 0" stroke={GLOW} strokeWidth="1.5" />
      </g>
      <g fill={SUN}>
        <circle cx="30" cy="22" r="1.8" />
        <circle cx="172" cy="30" r="2.4" />
        <circle cx="160" cy="112" r="1.6" />
      </g>
    </svg>
  )
}

const ICONS = {
  wheel: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v6m0 8v6M2 12h6m8 0h6M5 5l4.200 4.200m5.600 5.600L19 19M19 5l-4.200 4.200m-5.600 5.600L5 19',
  cards: 'M9 4h9a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 7L4.500 8a1 1 0 0 0-.700 1.200l3 11a1 1 0 0 0 1.200.700l4-1.100M13.500 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z',
  cap: 'M2 9l10-5 10 5-10 5zM6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v7',
  quill: 'M5 19c2-9 8-15 15-15 0 8-6 13-13 13M5 19l8-9M3 22h14',
  lotus: 'M12 4c3 3 4 8 0 13-4-5-3-10 0-13zM11 18c-5 0-8-4-8-9 5 0 8 4 8 9zm2 0c5 0 8-4 8-9-5 0-8 4-8 9zM6 21h12',
  star: 'M12 3l2.600 6.200 6.700.500-5.100 4.400 1.600 6.500L12 17l-5.800 3.600 1.600-6.500L2.700 9.700l6.700-.500z',
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  book: 'M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zm0 0v14',
  phone: 'M5 3h4l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z',
}

export type IconName = keyof typeof ICONS

export function Icon({ name, className = 'h-7 w-7' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

const SPARKS = [
  { top: '7%', left: '9%', size: '1.4rem', delay: '0s' },
  { top: '16%', left: '86%', size: '1rem', delay: '.9s' },
  { top: '34%', left: '5%', size: '.8rem', delay: '1.8s' },
  { top: '46%', left: '93%', size: '1.3rem', delay: '.4s' },
  { top: '63%', left: '12%', size: '1rem', delay: '2.3s' },
  { top: '78%', left: '80%', size: '.8rem', delay: '1.3s' },
  { top: '88%', left: '30%', size: '1.1rem', delay: '2.8s' },
]

const PETALS = [
  { left: '12%', delay: '0s' },
  { left: '34%', delay: '5s' },
  { left: '58%', delay: '9s' },
  { left: '76%', delay: '2.5s' },
  { left: '90%', delay: '7s' },
]

// The moving sky behind headers: drifting clouds, twinkling stars, falling petals.
export function Sky({ petals = false }: { petals?: boolean }) {
  return (
    <div className="sky-motion" aria-hidden="true">
      <div className="cloud -left-24 bottom-4" />
      <div className="cloud -right-28 top-1/3" style={{ animationDelay: '-7s', animationDuration: '23s' }} />
      {SPARKS.map((s) => (
        <span key={s.delay} className="spark" style={{ top: s.top, left: s.left, fontSize: s.size, animationDelay: s.delay }}>
          ✦
        </span>
      ))}
      <span className="shooting-star" />
      {petals && PETALS.map((p) => <span key={p.left} className="petal" style={{ left: p.left, animationDelay: p.delay }} />)}
    </div>
  )
}

const ORDER = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces']

// A sign by name, drawn as line art so it never turns into a coloured emoji.
export function ZodiacGlyph({ slug, className = 'h-7 w-7' }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={SIGNS[ORDER.indexOf(slug)]} />
    </svg>
  )
}
