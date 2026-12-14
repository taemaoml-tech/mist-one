import { Check, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useI18n } from '../i18n/I18n'
import { apiUrl, hasApi } from '../config'

const includes = ['Miston Turbo', 'Vidist Turbo', 'MIST Office Turbo', 'miAI Turbo']

export function TurboPage() {
  const { lang, t } = useI18n()
  const [yearly, setYearly] = useState(true)
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function checkout() {
    setStatus(null)
    if (!hasApi()) {
      setStatus(lang==='ua'
        ? 'Платіжний сервіс не підключено. Реальне оформлення MIST Turbo буде доступне після інтеграції платежів на бекенді (VITE_MIST_API_BASE).'
        : 'Payment provider is not connected. Real MIST Turbo checkout will be available after backend payment integration (VITE_MIST_API_BASE).')
      return
    }
    setLoading(true)
    try {
      const res = await fetch(apiUrl('/api/billing/checkout'), { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ plan: yearly ? 'turbo_yearly' : 'turbo_monthly' }) })
      const data = await res.json().catch(()=>({}))
      if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`)
      if (data?.url) window.location.href = data.url
      else setStatus(lang==='ua' ? 'Сервер прийняв запит, але не повернув URL оплати.' : 'Server accepted request but returned no checkout URL.')
    } catch (e:any) {
      setStatus(e?.message || (lang==='ua'?'Помилка запиту.':'Request failed.'))
    } finally { setLoading(false) }
  }

  return (
    <div>
      <section className="bg-[radial-gradient(ellipse_at_top,_rgba(129,43,255,0.12),_transparent_45%),linear-gradient(to_bottom,#f5f7fb,#fff)] py-16 lg:py-24">
        <div className="container-page max-w-5xl">
          <p className="section-kicker">MIST Turbo</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-dark">{t('turbo.title')}</h1>
          <p className="section-lead max-w-2xl">{lang==='ua'?'Одна підписка для розширених можливостей продуктів MIST.':'One subscription for expanded capabilities across MIST products.'}</p>

          <div className="mt-8 inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            <button onClick={()=>setYearly(false)} className={`px-5 py-2.5 rounded-full text-sm font-semibold ${!yearly?'bg-brand-dark text-white':'text-slate-600'}`}>{lang==='ua'?'Місяць':'Monthly'}</button>
            <button onClick={()=>setYearly(true)} className={`px-5 py-2.5 rounded-full text-sm font-semibold ${yearly?'bg-brand-dark text-white':'text-slate-600'}`}>{lang==='ua'?'Рік':'Yearly'}</button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-slate-500">MIST Turbo</div>
                  <div className="mt-2 flex items-end gap-2">
                    <span className="text-5xl font-bold text-brand-dark">{yearly ? '3299' : '299'}</span>
                    <span className="pb-2 text-slate-500">грн / {yearly ? (lang==='ua'?'рік':'year') : (lang==='ua'?'місяць':'month')}</span>
                  </div>
                </div>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-purple text-white flex items-center justify-center"><Sparkles /></div>
              </div>
              <ul className="mt-8 space-y-4">
                {includes.map(i => <li key={i} className="flex items-center gap-3 text-sm text-slate-700"><span className="h-7 w-7 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center"><Check size={15}/></span>{i}</li>)}
              </ul>
              <button onClick={checkout} disabled={loading} className="btn-primary !bg-brand-blue hover:!bg-[#0757d6] w-full mt-8 disabled:opacity-60">{loading ? (lang==='ua'?'Зачекайте...':'Please wait...') : t('turbo.cta')}</button>
              {status && <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">{status}</div>}
              <p className="mt-4 text-xs leading-6 text-slate-500">{lang==='ua'?'Реальну оплату не буде виконано без підключеного платіжного сервісу.':'No real payment is made without a connected payment provider.'}</p>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-brand-gray p-8">
              <h2 className="text-xl font-semibold text-brand-dark">{lang==='ua'?'Переваги':'Benefits'}</h2>
              <div className="mt-6 space-y-4">
                {(lang==='ua'
                  ? ['Єдина підписка для екосистеми MIST', 'Зручний перехід між продуктами', 'Преміум-можливості в сервісах MIST', 'Прозоре керування планом (після інтеграції billing)']
                  : ['One subscription for the MIST ecosystem', 'Smooth experience across products', 'Premium capabilities in MIST services', 'Clear plan management (after billing integration)']
                ).map(b => <div key={b} className="rounded-2xl bg-white border border-slate-200 p-4 text-sm text-slate-700">{b}</div>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
