import { Mail, MessageCircleQuestion, Shield } from 'lucide-react'
import { useState } from 'react'

export function SupportPage() {
  const [sent, setSent] = useState(false)
  return (
    <div>
      <section className="bg-gradient-to-b from-mist-50 to-white py-16 lg:py-20">
        <div className="container-page max-w-3xl">
          <p className="section-kicker">Підтримка</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">Як ми можемо допомогти?</h1>
          <p className="section-lead">Знайдіть відповіді на поширені запитання або надішліть повідомлення команді MIST.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {[
              { q: 'Що таке MIST Account?', a: 'MIST Account — єдиний акаунт для продуктів MIST. Єдина авторизація буде інтегрована в екосистему.' },
              { q: 'Що входить у MIST Turbo?', a: 'MIST Turbo включає Miston Turbo, Vidist Turbo, MIST Office Turbo та miAI Turbo.' },
              { q: 'Чи є реальна оплата на сайті?', a: 'Ні. Поки платіжний сервіс не підключено, реальні транзакції не здійснюються.' },
            ].map(item => (
              <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <div className="flex items-start gap-3">
                  <MessageCircleQuestion size={20} className="mt-0.5 text-mist-600 shrink-0" />
                  <div>
                    <h2 className="font-semibold text-slate-900">{item.q}</h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex gap-3">
              <Shield size={20} className="mt-0.5 text-slate-600 shrink-0" />
              <p className="text-sm leading-7 text-slate-600">Для питань безпеки та акаунта використовуйте офіційні канали підтримки MIST після запуску сервісу.</p>
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-slate-900">Написати в підтримку</h2>
            {!sent ? (
              <form className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                <label className="block"><span className="text-sm font-medium text-slate-700">Email</span><input required type="email" className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-mist-500" placeholder="you@example.com" /></label>
                <label className="block"><span className="text-sm font-medium text-slate-700">Повідомлення</span><textarea required className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-mist-500 min-h-32" placeholder="Опишіть питання..." /></label>
                <button type="submit" className="btn-primary w-full"><Mail size={16} /> Надіслати (демо)</button>
                <p className="text-xs text-slate-500">Форма демонстраційна: повідомлення не відправляється на сервер, поки не підключено бекенд підтримки.</p>
              </form>
            ) : (
              <div className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-sm text-emerald-800">Повідомлення збережено як демо. Підключіть бекенд підтримки, щоб приймати реальні звернення.</div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
