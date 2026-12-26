import { Sky } from './Art'

interface Props {
  eyebrow?: string
  title: string
  description?: string
}

export default function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="gold-edge relative overflow-hidden bg-sky-night py-16 sm:py-20">
      <div className="star-field pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <Sky />
      <div className="container-page relative flex flex-col items-center gap-3 text-center">
        {eyebrow && <span className="eyebrow text-head">{eyebrow}</span>}
        <h1 className="max-w-3xl text-3xl font-semibold text-head sm:text-4xl">{title}</h1>
        {description && <p className="max-w-2xl text-white/80">{description}</p>}
      </div>
    </section>
  )
}
