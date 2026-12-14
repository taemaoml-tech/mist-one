import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Search, X, ArrowRight } from 'lucide-react'
import { MistLogo } from './Logo'
import { useI18n } from '../i18n/I18n'

const productItems = [
  { id: 'miston', name: 'Miston', to: '/products#miston', desc: { ua: 'Месенджер для спілкування', en: 'Messenger for communication' } },
  { id: 'vidist', name: 'Vidist', to: '/products#vidist', desc: { ua: 'Соціальна мережа', en: 'Social network' } },
  { id: 'office', name: 'MIST Office', to: '/products#office', desc: { ua: 'Офісні інструменти', en: 'Office tools' } },
  { id: 'miai', name: 'miAI', to: '/products#miai', desc: { ua: 'Штучний інтелект MIST', en: 'MIST AI assistant' } },
]

export function Layout() {
  const { lang, setLang, t } = useI18n()
  const [mobile, setMobile] = useState(false)
  const [mega, setMega] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const [accountPreview, setAccountPreview] = useState(() => localStorage.getItem('mist.accountPreview') === '1')
  const loc = useLocation()
  const navigate = useNavigate()

  useEffect(() => { setMobile(false); setMega(false); setSearchOpen(false) }, [loc.pathname, loc.hash])
  useEffect(() => { localStorage.setItem('mist.accountPreview', accountPreview ? '1' : '0') }, [accountPreview])

  const nav = [
    { label: t('nav.ecosystem'), to: '/#ecosystem' },
    { label: t('nav.account'), to: '/account' },
    { label: t('nav.business'), to: '/about' },
    { label: t('nav.turbo'), to: '/turbo' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.support'), to: '/support' },
  ]

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="container-page flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="MIST home">
            <MistLogo />
            <span className="text-[22px] font-bold tracking-tight text-brand-dark">MIST</span>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            <div className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
              <button onClick={() => setMega(v => !v)} className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-dark">
                {t('nav.products')} <ChevronDown size={15} className={`transition ${mega ? 'rotate-180' : ''}`} />
              </button>
              {mega && (
                <div className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3">
                  <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft grid grid-cols-2 gap-2">
                    {productItems.map(p => (
                      <Link key={p.id} to={p.to} onClick={() => setMega(false)} className="group flex items-start gap-4 rounded-2xl p-4 hover:bg-brand-gray">
                        <div className="mt-0.5 h-10 w-10 rounded-xl bg-gradient-to-br from-brand-blue via-brand-cyan to-brand-purple shrink-0" />
                        <div>
                          <div className="font-semibold text-slate-900 flex items-center gap-2">{p.name} <ArrowRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" /></div>
                          <div className="mt-1 text-sm text-slate-500">{p.desc[lang]}</div>
                        </div>
                      </Link>
                    ))}
                    <Link to="/products" onClick={() => setMega(false)} className="col-span-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-brand-blue hover:bg-brand-gray">
                      {lang === 'ua' ? 'Переглянути всі продукти' : 'View all products'}
                    </Link>
                  </div>
                </div>
              )}
            </div>
            {nav.map(item => <NavLink key={item.to + item.label} to={item.to} className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-dark">{item.label}</NavLink>)}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => setSearchOpen(v => !v)} className="h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600" aria-label="Search"><Search size={18} /></button>
            <div className="flex items-center rounded-full border border-slate-200 p-1 text-xs font-semibold">
              <button onClick={() => setLang('ua')} className={`px-2.5 py-1.5 rounded-full ${lang === 'ua' ? 'bg-brand-dark text-white' : 'text-slate-600'}`}>UA</button>
              <button onClick={() => setLang('en')} className={`px-2.5 py-1.5 rounded-full ${lang === 'en' ? 'bg-brand-dark text-white' : 'text-slate-600'}`}>EN</button>
            </div>
            <Link to="/account" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-brand-dark">{t('nav.login')}</Link>
            <Link to="/account?mode=signup" className="inline-flex items-center rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0757d6] transition">{t('nav.join')}</Link>
          </div>

          <button className="xl:hidden h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-slate-100" onClick={() => setMobile(v => !v)} aria-label="Menu">{mobile ? <X size={20} /> : <Menu size={20} />}</button>
        </div>

        {searchOpen && (
          <div className="border-t border-slate-200 bg-white">
            <div className="container-page py-3">
              <form onSubmit={(e) => { e.preventDefault(); const s = q.toLowerCase().trim(); if (!s) return; navigate(s.includes('office') || s.includes('офіс') ? '/products#office' : s.includes('turbo') ? '/turbo' : s.includes('account') || s.includes('акаун') || s.includes('увій') ? '/account' : s.includes('vid') ? '/products#vidist' : s.includes('ai') ? '/products#miai' : s.includes('misto') || s.includes('месен') ? '/products#miston' : s.includes('підтрим') || s.includes('support') ? '/support' : '/products'); setQ(''); setSearchOpen(false) }} className="flex items-center gap-3">
                <Search size={18} className="text-slate-400" />
                <input value={q} onChange={e => setQ(e.target.value)} autoFocus placeholder={lang === 'ua' ? 'Пошук продуктів, підписок, підтримки...' : 'Search products, plans, support...'} className="w-full bg-transparent py-2 text-sm outline-none" />
              </form>
            </div>
          </div>
        )}

        {mobile && (
          <div className="xl:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-72px)] overflow-auto">
            <div className="container-page py-4 space-y-1">
              <Link to="/products" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">{t('nav.products')}</Link>
              {nav.map(item => <Link key={item.to + item.label} to={item.to} className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">{item.label}</Link>)}
              <div className="pt-3 flex items-center gap-2">
                <button onClick={() => setLang('ua')} className={`px-3 py-2 rounded-full text-xs font-semibold border ${lang==='ua'?'bg-brand-dark text-white border-brand-dark':'border-slate-200'}`}>UA</button>
                <button onClick={() => setLang('en')} className={`px-3 py-2 rounded-full text-xs font-semibold border ${lang==='en'?'bg-brand-dark text-white border-brand-dark':'border-slate-200'}`}>EN</button>
              </div>
              <div className="pt-3 grid grid-cols-2 gap-2">
                <Link to="/account" className="btn-secondary !py-2.5">{t('nav.login')}</Link>
                <Link to="/account?mode=signup" className="btn-primary !py-2.5 !bg-brand-blue hover:!bg-[#0757d6]">{t('nav.join')}</Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="pt-[72px]"><Outlet context={{ accountPreview, setAccountPreview }} /></main>

      <footer className="border-t border-slate-200 bg-brand-gray">
        <div className="container-page py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3"><MistLogo /><span className="text-xl font-bold text-brand-dark">MIST</span></div>
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">{lang === 'ua' ? 'Цифрова екосистема для спілкування, роботи, навчання та творчості.' : 'A digital ecosystem for communication, work, learning, and creativity.'}</p>
            </div>
            <FooterCol title="MIST" links={[[lang==='ua'?'Про компанію':'About','/about'],[lang==='ua'?'Екосистема':'Ecosystem','/#ecosystem'],[lang==='ua'?'Новини':'News','/about']]} />
            <FooterCol title={lang==='ua'?'Продукти':'Products'} links={[['Miston','/products#miston'],['Vidist','/products#vidist'],['MIST Office','/products#office'],['miAI','/products#miai']]} />
            <FooterCol title={lang==='ua'?'Обліковий запис':'Account'} links={[['MIST Account','/account'],[lang==='ua'?'Увійти':'Sign in','/account'],[lang==='ua'?'Створити акаунт':'Create account','/account?mode=signup'],[lang==='ua'?'Особистий кабінет':'Profile','/account']]} />
            <FooterCol title={lang==='ua'?'Підтримка':'Support'} links={[[lang==='ua'?'Центр допомоги':'Help center','/support'],[lang==='ua'?'Контакти':'Contacts','/support'],[lang==='ua'?'Конфіденційність':'Privacy','/privacy'],[lang==='ua'?'Умови використання':'Terms','/terms'],['MIST Turbo','/turbo']]} />
          </div>
          <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3"><MistLogo size={28} /><p className="text-sm text-slate-500">{t('footer.rights')}</p></div>
            <p className="text-sm text-slate-500">mist.one</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map(([label, to]) => <li key={to + label}><Link to={to} className="text-sm text-slate-600 hover:text-slate-900">{label}</Link></li>)}
      </ul>
    </div>
  )
}
