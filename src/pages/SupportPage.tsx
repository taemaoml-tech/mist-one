import { useState } from 'react'
import type { FormEvent } from 'react'
import { Mail, MessageCircleQuestion, Bug } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import { apiUrl, hasApi } from '../config'

export function SupportPage() {
  const { lang } = useI18n()
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email:'', subject:'', message:'' })
  const faqs = lang==='ua'
    ? [['Як створити MIST Account?','Відкрийте сторінку MIST Account і заповніть форму. Реальне створення акаунта активується після підключення серверної авторизації.'],['Чи працює єдиний вхід між продуктами?','Архітектура передбачає SSO для Miston, Vidist, MIST Office та miAI. Для повної роботи потрібен централізований auth-сервер.'],['Як підключити MIST Turbo?','На сторінці Turbo можна обрати план. Реальна оплата підключається через платіжний сервіс на бекенді.']]
    : [['How do I create a MIST Account?','Open the MIST Account page and fill in the form. Real account creation is enabled after backend auth integration.'],['Does single sign-on work across products?','The architecture is designed for SSO across Miston, Vidist, MIST Office, and miAI. A centralized auth server is required for full operation.'],['How do I get MIST Turbo?','Choose a plan on the Turbo page. Real payment is connected through a backend payment provider.']]

  async function submit(e: FormEvent) {
    e.preventDefault()
    setStatus(null)
    if (!hasApi()) { setStatus(lang==='ua'?'Бекенд підтримки не підключено (VITE_MIST_API_BASE). Повідомлення не відправлено.':'Support backend is not connected (VITE_MIST_API_BASE). Message was not sent.'); return }
    setLoading(true)
    try {
      const res = await fetch(apiUrl('/api/support'), { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
      const data = await res.json().catch(()=>({}))
      if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`)
      setStatus(lang==='ua'?'Повідомлення надіслано.':'Message sent.')
      setForm({ email:'', subject:'', message:'' })
    } catch (err:any) { setStatus(err?.message || (lang==='ua'?'Помилка.':'Error.')) }
    finally { setLoading(false) }
  }

  return (
    <div>
      <section className="bg-[linear-gradient(to_bottom,#f5f7fb,#fff)] py-16 lg:py-20">
        <div className="container-page max-w-3xl">
          <p className="section-kicker">{lang==='ua'?'Підтримка':'Support'}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-dark">{lang==='ua'?'Центр допомоги MIST':'MIST Help Center'}</h1>
          <p className="section-lead">{lang==='ua'?'Відповіді на поширені запитання, контакти та форма звернення.':'FAQ, contacts, and a support request form.'}</p>
        </div>
      </section>
      <section className="py-20">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-dark">{lang==='ua'?'Часті запитання':'FAQ'}</h2>
            {faqs.map(([q,a]) => (
              <div key={q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex gap-3"><MessageCircleQuestion size={20} className="text-brand-blue shrink-0 mt-0.5"/><div><div className="font-semibold text-slate-900">{q}</div><p className="mt-2 text-sm leading-7 text-slate-600">{a}</p></div></div>
              </div>
            ))}
            <div className="rounded-2xl border border-slate-200 bg-brand-gray p-5">
              <div className="flex gap-3"><Bug size={20} className="text-brand-purple shrink-0 mt-0.5"/><div><div className="font-semibold text-slate-900">{lang==='ua'?'Повідомити про проблему':'Report a problem'}</div><p className="mt-2 text-sm leading-7 text-slate-600">{lang==='ua'?'Опишіть проблему у формі — команда MIST отримає звернення після підключення бекенду підтримки.':'Describe the issue in the form — the MIST team will receive it after support backend is connected.'}</p></div></div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-brand-dark">{lang==='ua'?'Звернення до підтримки':'Contact support'}</h2>
            <form className="mt-5 space-y-4" onSubmit={submit}>
              <label className="block"><span className="text-sm font-medium text-slate-700">Email</span><input required type="email" value={form.email} onChange={e=>setForm(s=>({...s,email:e.target.value}))} className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-blue" /></label>
              <label className="block"><span className="text-sm font-medium text-slate-700">{lang==='ua'?'Тема':'Subject'}</span><input required value={form.subject} onChange={e=>setForm(s=>({...s,subject:e.target.value}))} className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-blue" /></label>
              <label className="block"><span className="text-sm font-medium text-slate-700">{lang==='ua'?'Повідомлення':'Message'}</span><textarea required value={form.message} onChange={e=>setForm(s=>({...s,message:e.target.value}))} className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-brand-blue min-h-32" /></label>
              {status && <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">{status}</div>}
              <button disabled={loading} className="btn-primary !bg-brand-blue hover:!bg-[#0757d6] w-full disabled:opacity-60"><Mail size={16}/> {loading ? (lang==='ua'?'Зачекайте...':'Please wait...') : (lang==='ua'?'Надіслати':'Send')}</button>
              <p className="text-xs text-slate-500">{lang==='ua'?'Форма працює з реальним API при налаштованому VITE_MIST_API_BASE. Без бекенду повідомлення не відправляється.':'Form uses real API when VITE_MIST_API_BASE is configured. Without backend no message is sent.'}</p>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
