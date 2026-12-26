import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/publicBase'
import { brand, hasWhatsApp, whatsappLink } from '../data/contact'
import { Icon, IconName, Lotus, Planet, Sky, ZodiacWheel } from './Art'

function greeting(hour: number) {
  if (hour < 12) return { en: 'Good Morning!', hi: 'सुप्रभात!' }
  if (hour < 17) return { en: 'Good Afternoon!', hi: 'शुभ दोपहर!' }
  return { en: 'Good Evening!', hi: 'शुभ संध्या!' }
}

interface Tile {
  icon: IconName
  label: { en: string; hi: string }
  to: string
  // Calculator pages are standalone HTML files, so they need a normal link.
  external?: boolean
}

const tiles: Tile[] = [
  { icon: 'wheel', label: { en: 'Kundali Analysis', hi: 'कुंडली विश्लेषण' }, to: '/tools/kundli-calculator.html', external: true },
  { icon: 'cards', label: { en: 'Tarot Reading', hi: 'टैरो रीडिंग' }, to: '/tarot' },
  { icon: 'cap', label: { en: 'Courses', hi: 'कोर्स' }, to: '/courses' },
  { icon: 'quill', label: { en: 'Handwriting Analysis', hi: 'हस्तलेख विश्लेषण' }, to: '/book?type=handwriting' },
  { icon: 'lotus', label: { en: 'About AstroMaya', hi: 'AstroMaya के बारे में' }, to: '/about' },
  { icon: 'star', label: { en: 'Our Services', hi: 'हमारी सेवाएं' }, to: '/#our-services' },
]

const tileClass = 'card flex min-h-[5.5rem] items-center gap-3 p-4 text-left font-serif text-lg font-semibold leading-tight text-gold'

export default function Hero() {
  const { locale, t } = useLanguage()
  const hello = greeting(new Date().getHours())

  return (
    <section className="relative overflow-hidden bg-sky-night">
      <div className="star-field pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <Sky petals />

      <div className="container-page relative grid gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col items-center gap-3 text-center animate-fade-in">
          <Lotus className="h-12 w-16 text-gold" />
          <h1 className="text-5xl font-semibold leading-none text-gold sm:text-6xl">{brand.name}</h1>
          <span className="gold-divider" aria-hidden="true">✦</span>
          <p className="font-serif text-lg text-gold">
            {locale === 'hi' ? 'खोजें • समझें • संतुलन पाएं' : 'Explore • Understand • Align'}
          </p>
          <ZodiacWheel className="mt-2 w-full max-w-[19rem] sm:max-w-sm" />
          <p className="max-w-md text-base text-ivory/90">{t('hero.description')}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link to="/book" className="btn-primary">
              {t('hero.ctaPrimary')}
            </Link>
            {hasWhatsApp && (
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn-ghost-light">
                {t('hero.ctaSecondary')}
              </a>
            )}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
          <div className="glass-card flex items-center gap-4 p-5">
            <span className="text-3xl text-sun" aria-hidden="true">✶</span>
            <div>
              <p className="font-serif text-2xl font-semibold text-gold">{hello[locale]}</p>
              <p className="text-sm text-ivory">
                {locale === 'hi' ? 'सितारों से मार्गदर्शन पाएं…' : 'Let the stars guide you…'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {tiles.map((tile) => {
              const inner = (
                <>
                  <Icon name={tile.icon} className="h-9 w-9 shrink-0" />
                  <span>{tile.label[locale]}</span>
                </>
              )
              return tile.external ? (
                <a key={tile.to} href={asset(tile.to)} className={tileClass}>
                  {inner}
                </a>
              ) : (
                <Link key={tile.to} to={tile.to} className={tileClass}>
                  {inner}
                </Link>
              )
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-gold/70 bg-panel p-5">
            <Planet className="pointer-events-none absolute -right-8 top-1/2 h-28 -translate-y-1/2 sm:right-0" />
            <div className="relative flex max-w-[65%] flex-col items-start gap-3">
              <p className="font-serif text-xl font-semibold italic leading-snug text-gold">
                {locale === 'hi' ? 'सितारों में छिपा जादू खोजें' : 'Discover the Magic within the Stars'} ✦
              </p>
              <Link to="/tools" className="btn-secondary !px-4 !py-2 text-xs">
                {locale === 'hi' ? 'अभी देखें' : 'Explore Now'} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
