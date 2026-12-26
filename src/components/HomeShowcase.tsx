import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { Icon, IconName, Lotus, LotusBloom, Meditation, TarotCards } from './Art'

const points = [
  { en: 'Gain clarity in love, career & life', hi: 'प्रेम, करियर और जीवन में स्पष्टता पाएं' },
  { en: 'Explore hidden energies', hi: 'छिपी ऊर्जाओं को समझें' },
  { en: 'Find your best path forward', hi: 'आगे का सही रास्ता खोजें' },
]

const services: { icon: IconName; label: { en: string; hi: string }; to: string; symbol?: string }[] = [
  { icon: 'wheel', label: { en: 'Kundali Analysis', hi: 'कुंडली विश्लेषण' }, to: '/astrology-services/janam-kundli-reading' },
  { icon: 'cards', label: { en: 'Tarot Reading', hi: 'टैरो रीडिंग' }, to: '/tarot-services' },
  { icon: 'quill', label: { en: 'Handwriting Analysis', hi: 'हस्तलेख विश्लेषण' }, to: '/book?type=handwriting' },
  { icon: 'star', label: { en: 'Vedic Consultation', hi: 'वैदिक परामर्श' }, to: '/astrology-services', symbol: 'ॐ' },
]

const tones = ['tone-pink', 'tone-gold', 'tone-gold', 'tone-pink']

export default function HomeShowcase() {
  const { locale } = useLanguage()

  return (
    <>
      <section className="relative overflow-hidden sec-pink py-14">
        <LotusBloom className="absolute -bottom-3 -left-10 w-40 opacity-80" />
        <div className="container-page relative grid items-center gap-8 lg:grid-cols-2">
          <TarotCards className="mx-auto w-full max-w-sm" />
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 text-head">
              <Icon name="cards" className="h-10 w-10" />
              <h2 className="text-3xl font-semibold">{locale === 'hi' ? 'टैरो रीडिंग' : 'Tarot Reading'}</h2>
            </div>
            <p className="text-body">{locale === 'hi' ? 'जिन जवाबों की तलाश है, उन्हें जानें…' : 'Uncover the answers you seek…'}</p>
            <ul className="flex flex-col gap-2 text-sm text-body">
              {points.map((p) => (
                <li key={p.en} className="flex gap-3">
                  <span className="text-head" aria-hidden="true">✦</span>
                  {p[locale]}
                </li>
              ))}
            </ul>
            <Link to="/book?type=tarot" className="btn-primary">
              {locale === 'hi' ? 'रीडिंग बुक करें' : 'Book a Reading'} →
            </Link>
          </div>
        </div>
      </section>

      <section id="our-services" className="relative scroll-mt-20 overflow-hidden bg-sky-night py-14">
        <LotusBloom className="absolute -bottom-3 -right-10 w-40 opacity-70" />
        <div className="container-page relative flex flex-col items-center gap-6 text-center">
          <Lotus className="h-10 w-14 text-head" />
          <h2 className="text-3xl font-semibold text-head">{locale === 'hi' ? 'हमारी सेवाएं' : 'Our Services'}</h2>
          <p className="text-body">
            {locale === 'hi' ? 'अपने जीवन को गहराई से समझें' : 'Discover deeper insights into your life'}
          </p>
          <div className="grid w-full max-w-4xl grid-cols-2 gap-3 lg:grid-cols-4">
            {services.map((s, i) => (
              <Link key={s.to} to={s.to} className={`card flex flex-col items-center gap-3 px-3 py-6 text-head ${tones[i]}`}>
                {s.symbol ? (
                  <span className="icon-disc h-14 w-14 text-3xl" aria-hidden="true">{s.symbol}</span>
                ) : (
                  <span className="icon-disc h-14 w-14">
                    <Icon name={s.icon} className="h-8 w-8" />
                  </span>
                )}
                <span className="flex-1 text-sm font-semibold text-body">{s.label[locale]}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-current text-sm" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
          <span className="gold-divider" aria-hidden="true">✦</span>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night py-14">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 text-head">
              <Lotus className="h-9 w-11" />
              <h2 className="text-3xl font-semibold">{locale === 'hi' ? 'AstroMaya के बारे में' : 'About AstroMaya'}</h2>
            </div>
            <p className="font-serif text-xl italic text-head">
              {locale === 'hi' ? 'सितारों के मार्गदर्शन में ब्रह्मांडीय ज्ञान की एक यात्रा…' : 'A journey of cosmic wisdom, guided by the stars…'}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-body">
              {locale === 'hi'
                ? 'AstroMaya ज्योतिष, टैरो और आध्यात्मिक समझ के लिए आपका भरोसेमंद स्थान है। हम प्राचीन ज्ञान को आधुनिक मार्गदर्शन के साथ जोड़ते हैं ताकि आपको संतुलन, स्पष्टता और शांति मिल सके।'
                : 'AstroMaya is your trusted space to explore astrology, tarot and spiritual insights. We blend ancient wisdom with modern guidance to help you find balance, clarity and peace.'}
            </p>
            <Link to="/about" className="btn-secondary">
              {locale === 'hi' ? 'और जानें' : 'Know More'} →
            </Link>
          </div>
          <div className="tone-pink mx-auto w-full max-w-sm rounded-3xl border-2 border-gold p-4 shadow-glow-pink">
            <Meditation className="w-full" />
          </div>
        </div>
      </section>
    </>
  )
}
