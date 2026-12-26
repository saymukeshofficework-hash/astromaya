import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { Icon, IconName } from './Art'

const items: { icon: IconName; label: { en: string; hi: string }; to: string; match: RegExp }[] = [
  { icon: 'home', label: { en: 'Home', hi: 'होम' }, to: '/', match: /^\/$/ },
  { icon: 'lotus', label: { en: 'Readings', hi: 'रीडिंग' }, to: '/#our-services', match: /^\/(tarot|astrology)(-services)?(\/|$)/ },
  { icon: 'book', label: { en: 'Learn', hi: 'सीखें' }, to: '/courses', match: /courses/ },
  { icon: 'phone', label: { en: 'Contact', hi: 'संपर्क' }, to: '/contact', match: /^\/contact/ },
]

export default function BottomNav() {
  const { locale } = useLanguage()
  const { pathname, hash } = useLocation()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-gold bg-abyss/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden" aria-label="Quick links">
      <ul className="grid grid-cols-4">
        {items.map((item) => {
          const active = hash === '#our-services' ? item.to === '/#our-services' : item.match.test(pathname)
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`m-1 flex flex-col items-center gap-1 rounded-2xl py-1.5 text-xs font-bold ${active ? 'bg-pink text-night' : 'text-gold'}`}
              >
                <Icon name={item.icon} className="h-6 w-6" />
                {item.label[locale]}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
