import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import CTA from '../components/CTA'
import { useLanguage } from '../i18n/LanguageContext'
import { astrologyServices } from '../data/services.astrology'
import { tarotServices } from '../data/services.tarot'
import NotFound from './NotFound'

const copy = {
  about: { en: 'About this reading', hi: 'इस रीडिंग के बारे में' },
  howItWorks: { en: 'How it works', hi: 'यह कैसे होता है' },
  whatToShare: { en: 'What you will need', hi: 'आपको क्या देना होगा' },
  others: { en: 'Other services you may like', hi: 'अन्य सेवाएं जो आपको पसंद आ सकती हैं' },
  allAstrology: { en: 'All Astrology Services', hi: 'सभी ज्योतिष सेवाएं' },
  allTarot: { en: 'All Tarot Readings', hi: 'सभी टैरो रीडिंग' },
  note: {
    en: 'Readings are for guidance and self-reflection. They do not replace medical, legal or financial advice.',
    hi: 'रीडिंग मार्गदर्शन और आत्म-चिंतन के लिए है। यह चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प नहीं है।',
  },
}

const steps = {
  astrology: [
    {
      en: 'Book your session and share your birth details.',
      hi: 'अपना सत्र बुक करें और अपनी जन्म संबंधी जानकारी साझा करें।',
    },
    {
      en: 'Your birth chart is studied carefully for this area of life.',
      hi: 'जीवन के इस क्षेत्र के लिए आपकी जन्म कुंडली का ध्यान से अध्ययन किया जाता है।',
    },
    {
      en: 'You receive clear, practical guidance and can ask your questions.',
      hi: 'आपको स्पष्ट, व्यावहारिक मार्गदर्शन मिलता है और आप अपने प्रश्न पूछ सकते हैं।',
    },
  ],
  tarot: [
    {
      en: 'Book your session and tell us what is on your mind.',
      hi: 'अपना सत्र बुक करें और बताएं कि आपके मन में क्या है।',
    },
    {
      en: 'Cards are drawn and read around your question.',
      hi: 'आपके प्रश्न को ध्यान में रखकर कार्ड निकाले और पढ़े जाते हैं।',
    },
    {
      en: 'You receive clear guidance on the situation and possible paths ahead.',
      hi: 'आपको स्थिति और आगे के संभावित रास्तों पर स्पष्ट मार्गदर्शन मिलता है।',
    },
  ],
  handwriting: [
    {
      en: 'Book your session and share a sample of your handwriting and signature.',
      hi: 'अपना सत्र बुक करें और अपनी लिखावट तथा हस्ताक्षर का नमूना साझा करें।',
    },
    {
      en: 'Your writing style and signature are studied in detail.',
      hi: 'आपकी लेखन शैली और हस्ताक्षर का विस्तार से अध्ययन किया जाता है।',
    },
    {
      en: 'You receive insights into the traits reflected in them, with practical suggestions.',
      hi: 'आपको उनमें झलकने वाले गुणों की जानकारी और व्यावहारिक सुझाव मिलते हैं।',
    },
  ],
}

const needs = {
  astrology: [
    { en: 'Date of birth', hi: 'जन्म तिथि' },
    { en: 'Exact time of birth', hi: 'जन्म का सही समय' },
    { en: 'Place of birth', hi: 'जन्म स्थान' },
    { en: 'Your main question or concern', hi: 'आपका मुख्य प्रश्न या चिंता' },
  ],
  tarot: [
    { en: 'Your question or the situation you want clarity on', hi: 'आपका प्रश्न या वह स्थिति जिस पर आप स्पष्टता चाहते हैं' },
    { en: 'An open mind and a few quiet minutes', hi: 'खुला मन और कुछ शांत मिनट' },
  ],
  handwriting: [
    { en: 'A few lines in your natural handwriting', hi: 'आपकी स्वाभाविक लिखावट में कुछ पंक्तियाँ' },
    { en: 'Your usual signature', hi: 'आपका सामान्य हस्ताक्षर' },
  ],
}

export default function ServiceDetail({ category }: { category: 'astrology' | 'tarot' }) {
  const { slug } = useParams()
  const { locale, t } = useLanguage()
  const list = category === 'astrology' ? astrologyServices : tarotServices
  const service = list.find((s) => s.slug === slug)

  if (!service) return <NotFound />

  const kind = service.slug === 'handwriting-signature-analysis' ? 'handwriting' : category
  const listPath = category === 'astrology' ? '/astrology-services' : '/tarot-services'
  const listLabel = category === 'astrology' ? copy.allAstrology[locale] : copy.allTarot[locale]
  const others = list.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={t(category === 'astrology' ? 'nav.astrology' : 'nav.tarot')}
        title={service.name[locale]}
        description={service.description[locale]}
      />

      <section className="bg-white py-16">
        <div className="container-page mx-auto flex max-w-3xl flex-col gap-10">
          <div className="flex items-start gap-4">
            <span
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blush-100 text-3xl"
              aria-hidden="true"
            >
              {service.icon}
            </span>
            <div>
              <h2 className="mb-2 text-xl font-semibold text-navy-900">{copy.about[locale]}</h2>
              <p className="text-sm leading-relaxed text-navy-800/70">{service.description[locale]}</p>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold text-navy-900">{copy.howItWorks[locale]}</h2>
            <ol className="flex flex-col gap-3">
              {steps[kind].map((step, i) => (
                <li key={i} className="card flex items-start gap-4 p-5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-600 text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-navy-800/80">{step[locale]}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold text-navy-900">{copy.whatToShare[locale]}</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm text-navy-800/80">
              {needs[kind].map((item, i) => (
                <li key={i}>{item[locale]}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link to={`/book?type=${kind}`} className="btn-primary">
              {t('common.bookReading')} →
            </Link>
            <Link to={listPath} className="btn-secondary">
              {listLabel}
            </Link>
          </div>

          <p className="text-xs text-navy-800/50">{copy.note[locale]}</p>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-soft-gradient py-16">
          <div className="container-page flex flex-col gap-8">
            <h2 className="text-2xl font-semibold text-navy-900">{copy.others[locale]}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </>
  )
}
