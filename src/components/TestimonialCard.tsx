import { Testimonial } from '../data/types'
import { useLanguage } from '../i18n/LanguageContext'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { locale } = useLanguage()

  return (
    <figure className="card flex h-full flex-col gap-4 p-6">
      <span className="text-3xl text-pink" aria-hidden="true">
        "
      </span>
      <blockquote className="flex-1 text-sm leading-relaxed text-ivory/90">{testimonial.quote[locale]}</blockquote>
      <figcaption className="flex flex-col gap-0.5 border-t border-glow/25 pt-3">
        <span className="text-sm font-semibold text-ivory">{testimonial.name}</span>
        {testimonial.location && <span className="text-xs text-ivory/65">{testimonial.location[locale]}</span>}
      </figcaption>
    </figure>
  )
}
