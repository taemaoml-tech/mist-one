import { ArrowRight, Brain, FileText, MessageCircle, Play, Sparkles } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

const items = [
  {
    id: 'miston',
    icon: MessageCircle,
    name: 'Miston',
    kicker: 'Спілкування',
    desc: 'Сучасний месенджер для повідомлень, дзвінків, груп і спільнот. Miston створений для швидкого та зручного спілкування — особистого й командного.',
    points: ['Особисті та групові чати', 'Дзвінки та обмін медіа', 'Спільноти й канали', 'Зручний інтерфейс для щоденного спілкування'],
    tone: 'from-mist-500 to-mist-700',
    bg: 'bg-mist-50',
  },
  {
    id: 'vidist',
    icon: Play,
    name: 'Vidist',
    kicker: 'Соціальна мережа',
    desc: 'Соціальна мережа для публікацій, спілкування та відкриття нового. Vidist допомагає ділитися моментами, знаходити цікаве й бути на зв’язку зі світом.',
    points: ['Публікації та стрічка', 'Спілкування навколо контенту', 'Відкриття нового', 'Сучасний візуальний досвід'],
    tone: 'from-violet-500 to-fuchsia-500',
    bg: 'bg-violet-50',
  },
  {
    id: 'office',
    icon: FileText,
    name: 'MIST Office',
    kicker: 'Робота та навчання',
    desc: 'Офісний пакет для створення документів, таблиць і презентацій. MIST Office допомагає працювати з ідеями, задачами та матеріалами в одному місці.',
    points: ['Документи', 'Таблиці', 'Презентації', 'Зручний простір для роботи й навчання'],
    tone: 'from-sky-500 to-mist-600',
    bg: 'bg-sky-50',
  },
  {
    id: 'miai',
    icon: Brain,
    name: 'miAI',
    kicker: 'Штучний інтелект',
    desc: 'Штучний інтелект MIST для відповідей на запитання, творчості, навчання та роботи. miAI допомагає швидше знаходити рішення та розвивати ідеї.',
    points: ['Відповіді на запитання', 'Допомога в навчанні', 'Підтримка творчості', 'Помічник для роботи'],
    tone: 'from-violet-500 to-mist-500',
    bg: 'bg-violet-50',
  },
]

export function ProductsPage() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }, [hash])

  return (
    <div>
      <section className="bg-gradient-to-b from-mist-50 to-white py-16 lg:py-20">
        <div className="container-page max-w-3xl">
          <p className="section-kicker">Продукти MIST</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">Інструменти, які доповнюють один одного</h1>
          <p className="section-lead">Від спілкування до творчості — продукти MIST створені, щоб бути зрозумілими, красивими та корисними щодня.</p>
        </div>
      </section>

      <section className="py-10 pb-20">
        <div className="container-page space-y-8">
          {items.map((p, idx) => {
            const Icon = p.icon
            const reverse = idx % 2 === 1
            return (
              <div key={p.id} id={p.id} className={`scroll-mt-24 grid items-center gap-8 rounded-[32px] border border-slate-200 bg-white p-6 shadow-card lg:grid-cols-2 lg:p-10 ${reverse ? '' : ''}`}>
                <div className={reverse ? 'lg:order-2' : ''}>
                  <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${p.tone} text-white shadow-soft`}>
                    <Icon size={26} />
                  </div>
                  <p className="mt-5 text-sm font-semibold tracking-[.16em] uppercase text-slate-500">{p.kicker}</p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{p.name}</h2>
                  <p className="mt-4 text-slate-600 leading-8">{p.desc}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {p.points.map(point => (
                      <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mist-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/account" className="btn-primary">Почати з MIST Account <ArrowRight size={16} /></Link>
                    <Link to="/turbo" className="btn-secondary">Подивитись Turbo</Link>
                  </div>
                </div>
                <div className={`${reverse ? 'lg:order-1' : ''}`}>
                  <div className={`rounded-[28px] ${p.bg} border border-slate-200 p-8 min-h-[320px] flex items-center justify-center`}>
                    <div className="w-full max-w-sm">
                      <div className="rounded-3xl bg-white p-6 shadow-soft border border-slate-200">
                        <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${p.tone} text-white`}><Icon size={22} /></div>
                        <div className="mt-5 h-3 w-28 rounded-full bg-slate-200" />
                        <div className="mt-3 h-3 w-full rounded-full bg-slate-100" />
                        <div className="mt-2 h-3 w-4/5 rounded-full bg-slate-100" />
                        <div className="mt-6 grid grid-cols-2 gap-3">
                          <div className="rounded-2xl bg-slate-50 p-4">
                            <Sparkles size={16} className="text-mist-500" />
                            <div className="mt-3 h-2.5 w-16 rounded-full bg-slate-200" />
                          </div>
                          <div className="rounded-2xl bg-slate-50 p-4">
                            <div className="h-4 w-4 rounded-full bg-violet-300" />
                            <div className="mt-3 h-2.5 w-16 rounded-full bg-slate-200" />
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-center text-sm text-slate-500">Візуальна презентація {p.name}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
