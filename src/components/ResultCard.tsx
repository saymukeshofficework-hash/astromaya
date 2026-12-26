import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

interface Section {
  label: string
  text: string
}

interface Props {
  title: string
  value: string
  sections: Section[]
}

export default function ResultCard({ title, value, sections }: Props) {
  const { t } = useLanguage()

  return (
    <div className="card overflow-hidden">
      <div className="bg-sky-night px-6 py-8 text-center text-white sm:px-10">
        <p className="eyebrow text-gold">{title}</p>
        <p className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">{value}</p>
      </div>
      <div className="grid gap-6 bg-ivory p-6 sm:grid-cols-2 sm:p-8">
        {sections.map((section) => (
          <div key={section.label}>
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-deep">{section.label}</h3>
            <p className="text-sm leading-relaxed text-ink">{section.text}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-glow/25 bg-night/60 px-6 py-6 text-center sm:px-10">
        <p className="mb-1 text-sm font-semibold text-ivory">{t('common.wantDeeperGuidance')}</p>
        <p className="mb-4 text-xs text-ivory/75">{t('common.deeperGuidanceNote')}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/book" className="btn-primary !px-5 !py-2.5 text-xs">
            {t('common.bookAstrologyConsultation')}
          </Link>
          <Link to="/book" className="btn-secondary !px-5 !py-2.5 text-xs">
            {t('common.bookTarotReading')}
          </Link>
        </div>
      </div>
    </div>
  )
}
