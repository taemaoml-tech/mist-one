import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Lang = 'ua' | 'en'
type Dict = Record<string, string>

const dicts: Record<Lang, Dict> = {
  ua: {
    'nav.products': 'Продукти', 'nav.ecosystem': 'Екосистема', 'nav.account': 'MIST Account', 'nav.business': 'Для бізнесу',
    'nav.turbo': 'MIST Turbo', 'nav.about': 'Про нас', 'nav.support': 'Підтримка', 'nav.login': 'Увійти', 'nav.join': 'Приєднатися',
    'hero.title': 'Твій цифровий світ. Твій MIST.',
    'hero.lead': 'MIST — єдина цифрова екосистема, яка об’єднує спілкування, соціальні мережі, офісні інструменти та штучний інтелект.',
    'hero.cta1': 'Відкрити екосистему', 'hero.cta2': 'Приєднатися до MIST',
    'eco.title': 'Екосистема MIST', 'eco.lead': 'Чотири продукти, які працюють разом в одному цифровому просторі.',
    'office.title': 'Уся продуктивність в одному місці.', 'office.lead': 'MIST Office — набір інструментів для документів, таблиць, презентацій, командної роботи та організації.',
    'account.title': 'Один акаунт. Увесь MIST.', 'account.lead': 'MIST Account — твій єдиний обліковий запис для доступу до всіх продуктів екосистеми MIST.',
    'account.create': 'Створити MIST Account', 'account.login': 'Увійти в MIST Account',
    'turbo.title': 'Більше можливостей із MIST Turbo.', 'turbo.month': 'на місяць', 'turbo.year': 'на рік', 'turbo.cta': 'Підключити MIST Turbo',
    'about.title': 'Ми створюємо цифрове майбутнє.', 'support.title': 'Підтримка MIST',
    'footer.rights': '© MIST. Усі права захищено.',
    'common.learnMore': 'Дізнатися більше', 'common.open': 'Відкрити', 'common.goTo': 'Перейти',
  },
  en: {
    'nav.products': 'Products', 'nav.ecosystem': 'Ecosystem', 'nav.account': 'MIST Account', 'nav.business': 'For business',
    'nav.turbo': 'MIST Turbo', 'nav.about': 'About', 'nav.support': 'Support', 'nav.login': 'Sign in', 'nav.join': 'Join MIST',
    'hero.title': 'Your digital world. Your MIST.',
    'hero.lead': 'MIST is a unified digital ecosystem that brings together communication, social media, office tools, and artificial intelligence.',
    'hero.cta1': 'Explore ecosystem', 'hero.cta2': 'Join MIST',
    'eco.title': 'MIST Ecosystem', 'eco.lead': 'Four products working together in one digital space.',
    'office.title': 'All productivity in one place.', 'office.lead': 'MIST Office is a suite of tools for documents, spreadsheets, presentations, teamwork, and organization.',
    'account.title': 'One account. All of MIST.', 'account.lead': 'MIST Account is your single account for access to every product in the MIST ecosystem.',
    'account.create': 'Create MIST Account', 'account.login': 'Sign in to MIST Account',
    'turbo.title': 'More possibilities with MIST Turbo.', 'turbo.month': 'per month', 'turbo.year': 'per year', 'turbo.cta': 'Get MIST Turbo',
    'about.title': 'We build the digital future.', 'support.title': 'MIST Support',
    'footer.rights': '© MIST. All rights reserved.',
    'common.learnMore': 'Learn more', 'common.open': 'Open', 'common.goTo': 'Go to',
  },
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string }
const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('mist.lang') === 'en' ? 'en' : 'ua'))
  useEffect(() => { localStorage.setItem('mist.lang', lang); document.documentElement.lang = lang === 'ua' ? 'uk' : 'en' }, [lang])
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k) => dicts[lang][k] ?? dicts.ua[k] ?? k }), [lang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
export function useI18n() {
  const v = useContext(I18nContext)
  if (!v) throw new Error('I18nProvider missing')
  return v
}
