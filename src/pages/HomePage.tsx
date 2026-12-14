import { ArrowRight, Brain, FileText, MessageCircle, Play, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

function HeroArt() {
  return (
    <svg viewBox="0 0 720 560" className="w-full h-auto" aria-hidden="true">
      <defs>
        <linearGradient id="h1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4F6DFF"/><stop offset="1" stopColor="#7C4DFF"/></linearGradient>
        <linearGradient id="h2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#A7BFFF"/><stop offset="1" stopColor="#DCCFFF"/></linearGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      <ellipse cx="360" cy="430" rx="250" ry="60" fill="#4F6DFF" opacity=".12" filter="url(#blur)" />
      <g transform="translate(120 90)">
        <rect x="0" y="40" width="320" height="220" rx="28" fill="white" stroke="#DCE5FF" />
        <rect x="0" y="40" width="320" height="52" rx="28" fill="#F4F7FF" />
        <rect x="0" y="68" width="320" height="24" fill="#F4F7FF" />
        <circle cx="28" cy="66" r="6" fill="#FF7A7A"/><circle cx="46" cy="66" r="6" fill="#FFCC66"/><circle cx="64" cy="66" r="6" fill="#7BD88F"/>
        <rect x="28" y="120" width="120" height="10" rx="5" fill="#DCE5FF" />
        <rect x="28" y="140" width="180" height="10" rx="5" fill="#EDF1FF" />
        <rect x="28" y="160" width="150" height="10" rx="5" fill="#EDF1FF" />
        <rect x="28" y="196" width="96" height="36" rx="18" fill="url(#h1)" />
        <text x="52" y="219" fill="white" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">MIST</text>
      </g>
      <g transform="translate(400 60)">
        <rect x="0" y="0" width="210" height="280" rx="30" fill="url(#h1)" />
        <circle cx="105" cy="78" r="34" fill="white" opacity=".18" />
        <path d="M89 82V66l16 13 16-13v16" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="42" y="150" fill="white" fontSize="22" fontFamily="Inter, sans-serif" fontWeight="700">Miston</text>
        <text x="38" y="176" fill="white" fontSize="12" fontFamily="Inter, sans-serif" opacity=".85">Повідомлення. Дзвінки.</text>
        <text x="56" y="194" fill="white" fontSize="12" fontFamily="Inter, sans-serif" opacity=".85">Спільноти.</text>
        <rect x="30" y="225" width="150" height="34" rx="17" fill="white" opacity=".18" />
        <text x="70" y="247" fill="white" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">Відкрити</text>
      </g>
      <g transform="translate(70 320)">
        <rect x="0" y="0" width="190" height="150" rx="26" fill="white" stroke="#DCE5FF" />
        <circle cx="42" cy="42" r="20" fill="#F0E9FF" />
        <path d="M34 42h16M42 34v16" stroke="#7C4DFF" strokeWidth="3" strokeLinecap="round" />
        <text x="74" y="46" fill="#1a2457" fontSize="16" fontFamily="Inter, sans-serif" fontWeight="700">miAI</text>
        <text x="24" y="86" fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif">Відповіді. Ідеї. Допомога.</text>
        <rect x="24" y="104" width="142" height="26" rx="13" fill="#F8F5FF" />
        <circle cx="38" cy="117" r="4" fill="#7C4DFF"/><circle cx="52" cy="117" r="4" fill="#A277FF" opacity=".7"/><circle cx="66" cy="117" r="4" fill="#C1A8FF" opacity=".5"/>
      </g>
      <g transform="translate(500 350)">
        <rect x="0" y="0" width="170" height="140" rx="26" fill="white" stroke="#DCE5FF" />
        <rect x="22" y="24" width="44" height="56" rx="10" fill="#E9EFFF" />
        <rect x="72" y="24" width="44" height="56" rx="10" fill="#F0E9FF" />
        <rect x="122" y="24" width="26" height="56" rx="10" fill="#F4F7FF" />
        <text x="24" y="110" fill="#1a2457" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">MIST Office</text>
      </g>
      <circle cx="520" cy="470" r="58" fill="url(#h2)" opacity=".45" />
      <circle cx="610" cy="120" r="34" fill="#7C4DFF" opacity=".12" />
    </svg>
  )
}

const products = [
  { id: 'miston', name: 'Miston', icon: MessageCircle, color: 'from-mist-500 to-mist-700', desc: 'Сучасний месенджер для повідомлень, дзвінків, груп і спільнот.' },
  { id: 'vidist', name: 'Vidist', icon: Play, color: 'from-violet-500 to-fuchsia-500', desc: 'Соціальна мережа для публікацій, спілкування та відкриття нового.' },
  { id: 'office', name: 'MIST Office', icon: FileText, color: 'from-sky-500 to-mist-600', desc: 'Офісний пакет для створення документів, таблиць і презентацій.' },
  { id: 'miai', name: 'miAI', icon: Brain, color: 'from-violet-500 to-mist-500', desc: 'Штучний інтелект MIST для відповідей, творчості, навчання та роботи.' },
]

export function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-mist-50 via-white to-white">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="section-kicker">Екосистема MIST</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              MIST — більше, ніж просто сервіси
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Усе необхідне для спілкування, роботи, навчання та творчості — в одній екосистемі.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/account" className="btn-primary">Почати безкоштовно <ArrowRight size={16} /></Link>
              <Link to="/products" className="btn-secondary">Дізнатися більше</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-mist-600" /> Один акаунт</span>
              <span className="inline-flex items-center gap-2"><Users size={16} className="text-mist-600" /> Для людей і команд</span>
              <span className="inline-flex items-center gap-2"><Sparkles size={16} className="text-mist-600" /> Розумні можливості</span>
            </div>
          </div>
          <div className="relative">
            <HeroArt />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="section-kicker">Продукти</p>
            <h2 className="section-title">Створено для кожного дня</h2>
            <p className="section-lead">Сервіси MIST працюють разом, щоб ви могли спілкуватися, створювати й розвиватися без зайвих перемикань.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map(p => {
              const Icon = p.icon
              return (
                <div key={p.id} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${p.color} text-white`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{p.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{p.desc}</p>
                  <Link to={`/products#${p.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mist-600 hover:text-mist-700">
                    Дізнатися більше <ArrowRight size={15} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="section-kicker">MIST Turbo</p>
            <h2 className="section-title">Одна підписка для всієї екосистеми</h2>
            <p className="section-lead">MIST Turbo відкриває розширені можливості Miston, Vidist, MIST Office та miAI в одному плані.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-card">
                <div className="text-sm text-slate-500">Місяць</div>
                <div className="mt-1 text-3xl font-bold text-slate-900">299 ₴</div>
              </div>
              <div className="rounded-2xl border border-mist-200 bg-white px-6 py-5 shadow-card ring-1 ring-mist-100">
                <div className="inline-flex rounded-full bg-mist-100 px-2.5 py-1 text-[11px] font-semibold text-mist-700">Економія 289 ₴</div>
                <div className="mt-2 text-sm text-slate-500">Рік</div>
                <div className="mt-1 text-3xl font-bold text-slate-900">3 299 ₴</div>
              </div>
            </div>
            <Link to="/turbo" className="btn-primary mt-8">Оформити MIST Turbo <ArrowRight size={16} /></Link>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-lg font-semibold text-slate-900">Що входить</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {['Miston Turbo', 'Vidist Turbo', 'MIST Office Turbo', 'miAI Turbo'].map(item => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-mist-500 to-violet-500 text-white"><Sparkles size={16} /></span>
                  <span className="text-sm font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-500">Один план — єдиний преміум-досвід у продуктах MIST.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="rounded-[32px] bg-gradient-to-br from-mist-600 to-violet-600 p-8 text-white shadow-glow sm:p-10">
            <p className="text-sm font-semibold tracking-[.18em] uppercase text-white/80">MIST Account</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Один акаунт — усі можливості</h2>
            <p className="mt-4 text-white/85 leading-8">Створіть один обліковий запис MIST і використовуйте його в Miston, Vidist, MIST Office та miAI.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/account" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100">Створити MIST Account</Link>
              <Link to="/account" className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">Увійти в MIST Account</Link>
            </div>
          </div>
          <div>
            <p className="section-kicker">Єдина екосистема</p>
            <h2 className="section-title">Продукти, які працюють разом</h2>
            <p className="section-lead">MIST створений так, щоб ваші інструменти були знайомими, пов’язаними та зручними — від повідомлення до документа, від ідеї до результату.</p>
            <div className="mt-8 space-y-4">
              {[
                ['Спілкування', 'Miston і Vidist допомагають залишатися на зв’язку.'],
                ['Робота та навчання', 'MIST Office та miAI підтримують ваші задачі й ідеї.'],
                ['Єдиний доступ', 'MIST Account об’єднує продукти екосистеми.'],
              ].map(([t,d]) => (
                <div key={t} className="flex gap-4 rounded-2xl border border-slate-200 p-4">
                  <div className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-mist-500" />
                  <div>
                    <div className="font-semibold text-slate-900">{t}</div>
                    <div className="mt-1 text-sm leading-7 text-slate-600">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
