import { Check, Crown, Sparkles, X } from 'lucide-react'
import { useState } from 'react'

const includes = ['Miston Turbo', 'Vidist Turbo', 'MIST Office Turbo', 'miAI Turbo']
const benefits = [
  'Єдина підписка для всієї екосистеми MIST',
  'Розширені можливості у кожному продукті',
  'Зручне керування одним планом',
  'Преміум-досвід для роботи, спілкування та творчості',
]

export function TurboPage() {
  const [open, setOpen] = useState(false)
  const [plan, setPlan] = useState<'month' | 'year'>('year')
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  return (
    <div>
      <section className="bg-gradient-to-b from-mist-50 via-white to-white py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="section-kicker">Підписка MIST</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">MIST Turbo</h1>
            <p className="section-lead max-w-xl">Єдина підписка для всієї екосистеми MIST. Більше можливостей у Miston, Vidist, MIST Office та miAI — в одному плані.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => { setOpen(true); setSent(false) }} className="btn-primary"><Crown size={16} /> Оформити MIST Turbo</button>
              <a href="#plans" className="btn-secondary">Переглянути плани</a>
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700"><Sparkles size={14} /> Преміум-екосистема</div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {includes.map(i => (
                <div key={i} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-mist-500 to-violet-500 text-white"><Check size={16} /></span>
                  <span className="text-sm font-medium text-slate-800">{i}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="plans" className="py-20 bg-slate-50 scroll-mt-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="section-kicker">Плани</p>
            <h2 className="section-title">Простий вибір, більше можливостей</h2>
            <p className="section-lead">Оберіть зручний період. Річний план економить 289 ₴ порівняно з оплатою по 299 ₴ щомісяця.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 max-w-4xl">
            <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-card">
              <p className="text-sm font-semibold text-slate-500">Місячний план</p>
              <div className="mt-3 flex items-end gap-2"><span className="text-4xl font-bold text-slate-900">299 ₴</span><span className="pb-1 text-slate-500">/ місяць</span></div>
              <p className="mt-4 text-sm leading-7 text-slate-600">Гнучкий варіант для початку.</p>
              <ul className="mt-6 space-y-3">
                {includes.map(i => <li key={i} className="flex items-center gap-3 text-sm text-slate-700"><Check size={16} className="text-mist-600" />{i}</li>)}
              </ul>
              <button onClick={() => { setPlan('month'); setOpen(true); setSent(false) }} className="btn-secondary mt-8 w-full">Обрати місячний план</button>
            </div>
            <div className="rounded-[28px] border border-mist-200 bg-white p-7 shadow-glow ring-1 ring-mist-100">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-500">Річний план</p>
                <span className="rounded-full bg-mist-100 px-3 py-1 text-xs font-semibold text-mist-700">Економія 289 ₴</span>
              </div>
              <div className="mt-3 flex items-end gap-2"><span className="text-4xl font-bold text-slate-900">3 299 ₴</span><span className="pb-1 text-slate-500">/ рік</span></div>
              <p className="mt-4 text-sm leading-7 text-slate-600">Найвигідніший вибір для регулярного користування екосистемою MIST.</p>
              <ul className="mt-6 space-y-3">
                {includes.map(i => <li key={i} className="flex items-center gap-3 text-sm text-slate-700"><Check size={16} className="text-mist-600" />{i}</li>)}
              </ul>
              <button onClick={() => { setPlan('year'); setOpen(true); setSent(false) }} className="btn-primary mt-8 w-full">Обрати річний план</button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page max-w-4xl">
          <h2 className="section-title">Чому MIST Turbo</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {benefits.map(b => (
              <div key={b} className="rounded-2xl border border-slate-200 p-5 flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist-100 text-mist-700"><Check size={16} /></span>
                <p className="text-sm leading-7 text-slate-700">{b}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate-500">Оплата буде доступна після підключення платіжного сервісу. Зараз на сайті немає реальної транзакції.</p>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button className="absolute inset-0 bg-slate-950/40" onClick={() => setOpen(false)} aria-label="Закрити" />
          <div className="relative w-full max-w-lg rounded-[28px] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Оформлення MIST Turbo</h3>
                <p className="mt-1 text-sm text-slate-500">{plan === 'year' ? 'Річний план — 3 299 ₴/рік' : 'Місячний план — 299 ₴/місяць'}</p>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-slate-100" aria-label="Закрити"><X size={18} /></button>
            </div>
            {!sent ? (
              <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <label className="block"><span className="text-sm font-medium text-slate-700">Імʼя</span><input required value={name} onChange={e=>setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-mist-500" placeholder="Ваше імʼя" /></label>
                <label className="block"><span className="text-sm font-medium text-slate-700">Email</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-mist-500" placeholder="you@example.com" /></label>
                <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm leading-6 text-amber-900">
                  Реальна оплата наразі не підключена. Після натискання ми збережемо ваш інтерес локально (демо-запит) і покажемо підтвердження без списання коштів.
                </div>
                <button type="submit" className="btn-primary w-full">Підтвердити інтерес до плану</button>
              </form>
            ) : (
              <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
                <p className="font-semibold text-emerald-900">Запит прийнято (демо)</p>
                <p className="mt-2 text-sm leading-7 text-emerald-800">Дякуємо, {name || 'користувачу'}! План <b>{plan === 'year' ? 'MIST Turbo Річний (3 299 ₴/рік)' : 'MIST Turbo Місячний (299 ₴/міс)'}</b> зафіксовано як демонстраційний запит для {email}. Реальна оплата не здійснювалась.</p>
                <button onClick={() => setOpen(false)} className="btn-secondary mt-4">Закрити</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
