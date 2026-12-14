import { useEffect, useState } from 'react'
import type { ReactNode, FormEvent } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { Shield, User, KeyRound, Mail, Phone, CheckCircle2, AlertCircle } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import { apiUrl, hasApi } from '../config'

type Ctx = { accountPreview: boolean; setAccountPreview: (v: boolean) => void }

export function AccountPage() {
  const { lang, t } = useI18n()
  const { accountPreview, setAccountPreview } = useOutletContext<Ctx>()
  const [params] = useSearchParams()
  const [mode, setMode] = useState<'signup' | 'login'>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', password:'', password2:'', agree:false })

  useEffect(() => { const m = params.get('mode'); if (m === 'signup' || m === 'login') setMode(m) }, [params])
  const set = (k: string, v: string | boolean) => setForm(s => ({ ...s, [k]: v }))

  const passwordOk = form.password.length >= 8 && /[A-Za-z]/.test(form.password) && /\d/.test(form.password)
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
  const phoneOk = /^\+?[0-9\s\-()]{10,20}$/.test(form.phone)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError(null); setInfo(null)
    if (!hasApi()) {
      setError(lang === 'ua'
        ? 'Сервер MIST Account ще не підключено. Для реальної реєстрації/входу потрібен бекенд (VITE_MIST_API_BASE) з підтвердженням email/SMS та SSO.'
        : 'MIST Account backend is not connected yet. Real registration/sign-in requires a backend (VITE_MIST_API_BASE) with email/SMS verification and SSO.')
      return
    }
    if (mode === 'signup') {
      if (!form.firstName || !form.lastName || !emailOk || !phoneOk || !passwordOk || form.password !== form.password2 || !form.agree) {
        setError(lang === 'ua' ? 'Перевірте поля форми: імʼя, прізвище, email, телефон, пароль (мін. 8, літера+цифра), підтвердження пароля та згоду.' : 'Please check form fields: name, email, phone, password (min 8, letter+number), confirmation and agreement.')
        return
      }
    }
    setLoading(true)
    try {
      const endpoint = mode === 'signup' ? '/api/auth/register' : '/api/auth/login'
      const payload = mode === 'signup'
        ? { firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone, password: form.password }
        : { email: form.email, password: form.password }
      const res = await fetch(apiUrl(endpoint), { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(payload) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`)
      setInfo(lang === 'ua'
        ? (mode === 'signup' ? 'Запит прийнято сервером. Завершіть підтвердження email/SMS за інструкцією сервера.' : 'Вхід виконано успішно (відповідь сервера отримана).')
        : (mode === 'signup' ? 'Request accepted by server. Complete email/SMS verification as instructed by server.' : 'Signed in successfully (server response received).'))
    } catch (err: any) {
      setError(err?.message || (lang === 'ua' ? 'Помилка запиту.' : 'Request failed.'))
    } finally { setLoading(false) }
  }

  return (
    <div>
      <section className="bg-[radial-gradient(ellipse_at_top,_rgba(32,212,242,0.14),_transparent_45%),linear-gradient(to_bottom,#f5f7fb,#fff)] py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 items-start">
          <div>
            <p className="section-kicker">MIST Account</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-dark">{t('account.title')}</h1>
            <p className="section-lead max-w-xl">{t('account.lead')}</p>
            <div className="mt-8 space-y-3">
              {['Miston', 'Vidist', 'MIST Office', 'miAI'].map(p => (
                <div key={p} className="flex items-center justify-between rounded-2xl bg-white border border-slate-200 px-4 py-3 shadow-sm">
                  <span className="text-sm font-medium text-slate-800">{p}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700"><CheckCircle2 size={14} /> {lang==='ua'?'Підтримка MIST Account':'MIST Account ready'}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900">
              <div className="font-semibold mb-1">{lang==='ua'?'Важливо про реальну інтеграцію':'Important: real integration'}</div>
              {lang==='ua'
                ? 'Реальна реєстрація/вхід, підтвердження email/SMS, SSO та кабінет потребують серверного бекенду. Ця сторінка не використовує фальшиву авторизацію. Для підключення задайте VITE_MIST_API_BASE і реалізуйте серверні ендпоінти.'
                : 'Real registration/sign-in, email/SMS verification, SSO and profile require a backend. This page does not use fake auth. Set VITE_MIST_API_BASE and implement server endpoints to connect.'}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-6 sm:p-8 shadow-soft">
            <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
              <button onClick={()=>setMode('login')} className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold ${mode==='login'?'bg-white shadow-sm text-brand-dark':'text-slate-600'}`}>{t('account.login')}</button>
              <button onClick={()=>setMode('signup')} className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold ${mode==='signup'?'bg-white shadow-sm text-brand-dark':'text-slate-600'}`}>{t('account.create')}</button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={submit}>
              {mode==='signup' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={lang==='ua'?"Ім'я":"First name"} value={form.firstName} onChange={v=>set('firstName',v)} />
                  <Field label={lang==='ua'?'Прізвище':'Last name'} value={form.lastName} onChange={v=>set('lastName',v)} />
                </div>
              )}
              <Field label={lang==='ua'?'Електронна пошта':'Email'} type="email" value={form.email} onChange={v=>set('email',v)} icon={<Mail size={16} />} />
              {mode==='signup' && <Field label={lang==='ua'?'Номер мобільного телефону':'Mobile phone'} value={form.phone} onChange={v=>set('phone',v)} icon={<Phone size={16} />} placeholder="+380..." />}
              <Field label={lang==='ua'?'Пароль':'Password'} type="password" value={form.password} onChange={v=>set('password',v)} icon={<KeyRound size={16} />} />
              {mode==='signup' && <Field label={lang==='ua'?'Повторення пароля':'Repeat password'} type="password" value={form.password2} onChange={v=>set('password2',v)} icon={<KeyRound size={16} />} />}
              {mode==='signup' && (
                <label className="flex items-start gap-3 text-sm text-slate-600">
                  <input type="checkbox" checked={form.agree} onChange={e=>set('agree',e.target.checked)} className="mt-1" />
                  <span>{lang==='ua'?'Я погоджуюся з умовами використання та політикою конфіденційності.':'I agree to the Terms of Use and Privacy Policy.'}</span>
                </label>
              )}

              {error && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex gap-2"><AlertCircle size={16} className="mt-0.5 shrink-0"/><span>{error}</span></div>}
              {info && <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{info}</div>}

              <button type="submit" disabled={loading} className="btn-primary !bg-brand-blue hover:!bg-[#0757d6] w-full disabled:opacity-60">
                {loading ? (lang==='ua'?'Зачекайте...':'Please wait...') : (mode==='signup' ? t('account.create') : t('account.login'))}
              </button>
            </form>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-slate-900">{lang==='ua'?'Попередній перегляд профілю (демо UI)':'Profile preview (demo UI)'}</div>
                  <div className="text-xs text-slate-500 mt-1">{lang==='ua'?'Лише для демонстрації інтерфейсу меню. Не є реальним входом.':'UI preview only. Not a real sign-in.'}</div>
                </div>
                <button onClick={() => setAccountPreview(!accountPreview)} className={accountPreview ? 'btn-secondary !py-2 !px-4' : 'btn-primary !py-2 !px-4 !bg-slate-900'}>{accountPreview ? (lang==='ua'?'Вимкнути':'Enable off') : (lang==='ua'?'Увімкнути':'Enable')}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-gray">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[{icon:User,title:lang==='ua'?'Профіль':'Profile',text:lang==='ua'?'Імʼя, пошта, телефон, аватар, налаштування.':'Name, email, phone, avatar, settings.'},{icon:Shield,title:lang==='ua'?'Безпека':'Security',text:lang==='ua'?'Пароль, сесії, контроль доступу (після підключення бекенду).':'Password, sessions, access control (after backend integration).'},{icon:KeyRound,title:'SSO',text:lang==='ua'?'Єдиний вхід для Miston, Vidist, MIST Office, miAI (потрібен централізований auth-сервер).':'Single sign-on for Miston, Vidist, MIST Office, miAI (requires centralized auth server).'}].map(c=>{const Icon=c.icon; return <div key={c.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card"><div className="h-12 w-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center"><Icon size={22}/></div><h3 className="mt-5 font-semibold text-slate-900">{c.title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{c.text}</p></div>})}
        </div>
      </section>
    </div>
  )
}

function Field({ label, value, onChange, type='text', icon, placeholder }: { label:string; value:string; onChange:(v:string)=>void; type?:string; icon?:ReactNode; placeholder?:string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <div className="mt-1.5 relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>}
        <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={`w-full rounded-xl border border-slate-300 ${icon?'pl-10':'pl-4'} pr-4 py-3 text-sm outline-none focus:border-brand-blue`} />
      </div>
    </label>
  )
}
