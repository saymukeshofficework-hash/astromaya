import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'
import { useLanguage } from '../i18n/LanguageContext'

const aboutMe = {
  title: { en: 'A Little About Me', hi: 'मेरे बारे में थोड़ा-सा' },
  paragraphs: [
    {
      en: "Hello! I'm the person behind AstroMaya. My interest in astrology comes from a curiosity about life, human nature and the mysteries of the universe. Over the past three years, I've been exploring and practising astrology, along with Tarot reading, learning how these ancient tools can offer guidance, clarity and a different perspective on life's questions.",
      hi: 'नमस्ते! AstroMaya के पीछे मैं हूँ। ज्योतिष में मेरी रुचि जीवन, मानव स्वभाव और ब्रह्मांड के रहस्यों को जानने की जिज्ञासा से आई है। पिछले तीन वर्षों से ज्योतिष और टैरो रीडिंग की खोज और अभ्यास जारी है, और साथ ही यह सीखना भी कि ये प्राचीन विधाएँ जीवन के सवालों पर कैसे मार्गदर्शन, स्पष्टता और एक अलग नज़रिया दे सकती हैं।',
    },
    {
      en: "I believe astrology is not about creating fear or predicting a fixed future. It's about understanding ourselves better, recognising our strengths and challenges, and finding a little more clarity along the way.",
      hi: 'मेरा मानना है कि ज्योतिष का मतलब डर पैदा करना या तय भविष्य बताना नहीं है। इसका मतलब है खुद को बेहतर समझना, अपनी खूबियों और चुनौतियों को पहचानना, और इस राह में थोड़ी और स्पष्टता पाना।',
    },
    {
      en: "Through AstroMaya, I hope to make astrology more approachable, meaningful and easy to understand. Whether you're exploring your birth chart or seeking guidance through Tarot, I'm happy to be a small part of your journey of self-discovery.",
      hi: 'AstroMaya के माध्यम से मेरी कोशिश है कि ज्योतिष और सहज, सार्थक और समझने में आसान बने। चाहे आप अपनी जन्म कुंडली को जान रहे हों या टैरो से मार्गदर्शन चाहते हों, आपकी आत्म-खोज की यात्रा का एक छोटा हिस्सा बनकर मुझे खुशी होगी।',
    },
    {
      en: "Welcome to AstroMaya. Let's explore what the stars have to say!",
      hi: 'AstroMaya में आपका स्वागत है। आइए जानें कि सितारे क्या कहते हैं!',
    },
  ],
}

export default function About() {
  const { locale, t } = useLanguage()

  return (
    <>
      <PageHero eyebrow={t('nav.about')} title={t('sections.aboutPreviewTitle')} description={t('trust.title')} />
      <section className="sec-gold py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr,1.4fr] lg:items-start">
          <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24">
            <div className="glass-card overflow-hidden border-gold tone-pink p-3 shadow-card">
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-4 rounded-xl bg-sky-night text-center text-white">
                <span className="text-6xl" aria-hidden="true">✦</span>
                <span className="font-serif text-3xl font-semibold">AstroMaya</span>
                <span className="px-8 text-sm text-white/70">
                  {locale === 'hi' ? 'टैरो रीडर, ज्योतिषी एवं शिक्षिका' : 'Tarot Reader, Astrologer & Teacher'}
                </span>
              </div>
            </div>
          </div>
          <div className="reading-panel flex flex-col gap-10">
            <div>
              <h2 className="mb-4 text-xl font-semibold text-head">{aboutMe.title[locale]}</h2>
              <div className="flex flex-col gap-4">
                {aboutMe.paragraphs.map((paragraph) => (
                  <p key={paragraph.en} className="text-sm leading-relaxed text-body/80">
                    {paragraph[locale]}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
