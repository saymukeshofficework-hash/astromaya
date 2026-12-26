import { Link } from 'react-router-dom'
import { Consultation } from '../data/types'
import { useLanguage } from '../i18n/LanguageContext'

export default function ConsultationCard({ consultation }: { consultation: Consultation }) {
  const { locale, t } = useLanguage()

  return (
    <div className="card flex h-full flex-col gap-4 p-6 text-center">
      <span
        className="mx-auto icon-disc h-14 w-14 text-3xl"
        aria-hidden="true"
      >
        {consultation.icon}
      </span>
      <h3 className="text-lg font-semibold text-head">{consultation.name[locale]}</h3>
      <p className="flex-1 text-sm leading-relaxed text-body/80">{consultation.description[locale]}</p>
      <p className="font-serif text-2xl font-semibold text-accent">{consultation.price[locale]}</p>
      <Link to={`/book?type=${consultation.bookingType}`} className="btn-primary w-full">
        {t('common.bookReading')}
      </Link>
    </div>
  )
}
