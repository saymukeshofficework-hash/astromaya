import PageHero from '../components/PageHero'
import { useLanguage } from '../i18n/LanguageContext'

export default function Disclaimer() {
  const { locale, t } = useLanguage()

  return (
    <>
      <PageHero eyebrow={t('footer.disclaimer')} title={t('footer.disclaimer')} />
      <section className="sec-pink py-16">
        <div className="reading-panel mx-4 flex max-w-3xl flex-col gap-8 sm:mx-auto">
          <div>
            <h2 className="mb-2 text-lg font-semibold text-deep">
              {locale === 'hi' ? 'परामर्श एवं रीडिंग' : 'Consultations & Readings'}
            </h2>
            <p className="text-sm leading-relaxed text-ink">{t('disclaimer.general')}</p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-semibold text-deep">
              {locale === 'hi' ? 'निःशुल्क टूल्स एवं राशिफल' : 'Free Tools & Horoscope'}
            </h2>
            <p className="text-sm leading-relaxed text-ink">{t('disclaimer.tools')}</p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-semibold text-deep">
              {locale === 'hi' ? 'कोर्स' : 'Courses'}
            </h2>
            <p className="text-sm leading-relaxed text-ink">
              {locale === 'hi'
                ? 'कोर्स शैक्षणिक उद्देश्यों के लिए हैं। परिणाम व्यक्तिगत अभ्यास, प्रयास एवं परिस्थितियों के अनुसार भिन्न हो सकते हैं।'
                : 'Courses are provided for educational purposes. Outcomes may vary based on individual practice, effort and circumstances.'}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
