import { ArrowRight, CheckCircle2, KeyRound, Shield, User, X } from 'lucide-react'
import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'

type Ctx = { accountPreview: boolean; setAccountPreview: (v: boolean) => void }

export function AccountPage() {
  const { accountPreview, setAccountPreview } = useOutletContext<Ctx>()
  const [mode, setMode] = useState<'signin' | 'signup' | null>(null)

  return (
    <div>
      <section className="bg-gradient-to-b from-mist-50 to-white py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="section-kicker">MIST Account</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">Один акаунт — усі можливості</h1>
            <p className="section-lead max-w-xl">MIST Account — один єдиний акаунт для всієї екосистеми MIST. Створіть обліковий запис один раз і використовуйте його в усіх продуктах.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => setMode('signup')} className="btn-primary"><User size={16} /> Створити MIST Account</button>
              <button onClick={() => setMode('signin')} className="btn-secondary"><KeyRound size={16} /> Увійти в MIST Account</button>
            </div>
            <p className="mt-4 text-sm text-slate-500">Єдина система авторизації готується до інтеграції з продуктами MIST.</p>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-mist-500 to-violet-500 text-white font-bold text-lg">M</div>
              <div>
                <div className="font-semibold text-slate-900">MIST Account</div>
                <div className="text-sm text-slate-500">Єдиний доступ до екосистеми</div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {['Miston', 'Vidist', 'MIST Office', 'miAI'].map(p => (
                <div key={p} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <span className="text-sm font-medium text-slate-800">{p}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700"><CheckCircle2 size={14} /> Підтримка MIST Account</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container-page max-w-5xl">
          <h2 className="section-title">Що дає MIST Account</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: User, title: 'Один профіль', text: 'Єдині дані акаунта для всіх сервісів MIST.' },
              { icon: Shield, title: 'Безпека та контроль', text: 'Єдина точка входу та керування доступом (інтеграція готується).' },
              { icon: KeyRound, title: 'Простий доступ', text: 'Один вхід — і ви готові користуватися продуктами екосистеми.' },
            ].map(c => {
              const Icon = c.icon
              return (
                <div key={c.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mist-100 text-mist-700"><Icon size={22} /></div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{c.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{c.text}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">Попередній перегляд профілю (демо-інтерфейс)</h3>
                <p className="mt-1 text-sm text-slate-600">Показує, як виглядатиме кнопка профілю в меню після підключення реальної авторизації. Це не справжній вхід.</p>
              </div>
              <button onClick={() => setAccountPreview(!accountPreview)} className={accountPreview ? 'btn-secondary' : 'btn-primary'}>
                {accountPreview ? 'Вимкнути превʼю' : 'Увімкнути превʼю'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {mode && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button className="absolute inset-0 bg-slate-950/40" onClick={() => setMode(null)} aria-label="Закрити" />
          <div className="relative w-full max-w-lg rounded-[28px] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{mode === 'signup' ? 'Створити MIST Account' : 'Увійти в MIST Account'}</h3>
                <p className="mt-1 text-sm text-slate-500">Єдина авторизація MIST</p>
              </div>
              <button onClick={() => setMode(null)} className="rounded-full p-2 hover:bg-slate-100" aria-label="Закрити"><X size={18} /></button>
            </div>
            <div className="mt-6 rounded-2xl border border-mist-200 bg-mist-50 p-5">
              <p className="font-semibold text-slate-900">Інтеграція авторизації готується</p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                MIST Account буде єдиним акаунтом для Miston, Vidist, MIST Office та miAI. Реальна реєстрація/вхід будуть підключені після запуску єдиної системи авторизації. На цьому сайті ми не створюємо фальшиву авторизацію.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button onClick={() => { setAccountPreview(true); setMode(null) }} className="btn-primary">Показати демо-превʼю профілю <ArrowRight size={16} /></button>
                <button onClick={() => setMode(null)} className="btn-secondary">Зрозуміло</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
