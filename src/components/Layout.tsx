import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Search, User, X } from 'lucide-react'
import { Logo } from './Logo'

const productLinks = [
  { to: '/products#miston', label: 'Miston', desc: 'Месенджер для спілкування' },
  { to: '/products#vidist', label: 'Vidist', desc: 'Соціальна мережа' },
  { to: '/products#office', label: 'MIST Office', desc: 'Документи, таблиці, презентації' },
  { to: '/products#miai', label: 'miAI', desc: 'Штучний інтелект MIST' },
]
const subLinks = [
  { to: '/turbo', label: 'MIST Turbo', desc: 'Єдина підписка екосистеми' },
  { to: '/turbo#plans', label: 'Плани', desc: 'Місячний та річний' },
]

function Dropdown({ label, items }: { label: string; items: { to: string; label: string; desc: string }[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button onClick={() => setOpen(v => !v)} className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-950">
        {label} <ChevronDown size={15} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-2">
          <div className="w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
            {items.map(i => (
              <Link key={i.to} to={i.to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 hover:bg-slate-50">
                <div className="text-sm font-semibold text-slate-900">{i.label}</div>
                <div className="mt-0.5 text-xs text-slate-500">{i.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function Layout() {
  const [mobile, setMobile] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const [accountPreview, setAccountPreview] = useState(() => localStorage.getItem('mist.accountPreview') === '1')
  const loc = useLocation()
  const navigate = useNavigate()

  useEffect(() => { setMobile(false); setSearchOpen(false) }, [loc.pathname, loc.hash])
  useEffect(() => { localStorage.setItem('mist.accountPreview', accountPreview ? '1' : '0') }, [accountPreview])

  const navClass = ({ isActive }: { isActive: boolean }) => `px-3 py-2 text-sm font-medium ${isActive ? 'text-slate-950' : 'text-slate-700 hover:text-slate-950'}`

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 glass">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5" aria-label="MIST головна">
              <Logo />
              <span className="text-xl font-bold tracking-tight text-slate-900">MIST</span>
            </Link>
            <nav className="hidden lg:flex items-center gap-1">
              <Dropdown label="Продукти" items={productLinks} />
              <NavLink to="/products#miai" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-950">ШІ</NavLink>
              <NavLink to="/about" className={navClass}>Для бізнесу</NavLink>
              <Dropdown label="Підписки" items={subLinks} />
              <NavLink to="/about" className={navClass}>Про нас</NavLink>
            </nav>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => setSearchOpen(v => !v)} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100" aria-label="Пошук">
              <Search size={18} />
            </button>
            {accountPreview ? (
              <button onClick={() => setAccountPreview(false)} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-mist-500 to-violet-500 text-[10px] font-bold text-white">M</span>
                MIST Account
              </button>
            ) : (
              <Link to="/account" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-950">Увійти</Link>
            )}
            <Link to="/account" className="btn-primary !py-2.5">MIST Account</Link>
          </div>
          <button className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100" onClick={() => setMobile(v => !v)} aria-label="Меню">
            {mobile ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {searchOpen && (
          <div className="border-t border-slate-200 bg-white">
            <div className="container-page py-3">
              <form onSubmit={(e) => {
                e.preventDefault()
                const t = q.toLowerCase().trim()
                if (!t) return
                const dest = t.includes('turbo') || t.includes('підпис') ? '/turbo'
                  : t.includes('office') || t.includes('офіс') ? '/products#office'
                  : t.includes('vid') || t.includes('відіст') ? '/products#vidist'
                  : t.includes('ai') || t.includes('ші') || t.includes('miаi') ? '/products#miai'
                  : t.includes('misto') || t.includes('месен') ? '/products#miston'
                  : t.includes('акаун') || t.includes('account') || t.includes('увій') ? '/account'
                  : t.includes('підтрим') || t.includes('support') ? '/support'
                  : t.includes('про') || t.includes('about') || t.includes('бізнес') ? '/about'
                  : '/products'
                navigate(dest)
                setSearchOpen(false)
                setQ('')
              }} className="flex items-center gap-3">
                <Search size={18} className="text-slate-400" />
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Пошук продуктів, підписок, підтримки..." className="w-full bg-transparent py-2 text-sm outline-none" autoFocus />
              </form>
            </div>
          </div>
        )}
        {mobile && (
          <div className="lg:hidden border-t border-slate-200 bg-white">
            <div className="container-page py-4 space-y-1">
              <NavLink to="/products" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">Продукти</NavLink>
              <NavLink to="/products#miai" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">ШІ</NavLink>
              <NavLink to="/about" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">Для бізнесу / Про нас</NavLink>
              <NavLink to="/turbo" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">MIST Turbo</NavLink>
              <NavLink to="/account" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">MIST Account</NavLink>
              <NavLink to="/support" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-50">Підтримка</NavLink>
              <div className="pt-2 flex gap-2">
                <Link to="/account" className="btn-primary flex-1 !py-2.5"><User size={16} /> Увійти</Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main><Outlet context={{ accountPreview, setAccountPreview }} /></main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="container-page py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <Logo />
                <span className="text-xl font-bold tracking-tight">MIST</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">MIST — цифрова екосистема для спілкування, роботи, навчання та творчості. Один простір. Більше можливостей.</p>
            </div>
            <FooterCol title="Продукти" links={[['Miston','/products#miston'],['Vidist','/products#vidist'],['MIST Office','/products#office'],['miAI','/products#miai']]} />
            <FooterCol title="Для користувачів" links={[['Почати безкоштовно','/account'],['Про MIST','/about'],['Підтримка','/support']]} />
            <FooterCol title="Підписки та акаунт" links={[['MIST Turbo','/turbo'],['MIST Account','/account'],['Переваги Turbo','/turbo#plans']]} />
            <FooterCol title="Юридична інформація" links={[['Політика конфіденційності','/privacy'],['Умови використання','/terms']]} />
          </div>
          <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">© {new Date().getFullYear()} MIST. Усі права захищено.</p>
            <p className="text-sm text-slate-500">mist.one — офіційний портал екосистеми MIST</p>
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
        {links.map(([label, to]) => <li key={to+label}><Link to={to} className="text-sm text-slate-600 hover:text-slate-900">{label}</Link></li>)}
      </ul>
    </div>
  )
}
