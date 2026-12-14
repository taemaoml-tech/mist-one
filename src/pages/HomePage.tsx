import { ArrowRight, Brain, FileText, MessageCircle, Play, Sparkles, Shield, Cloud, BarChart3, Mail, NotebookPen, Database, BookOpen, Workflow, Users, FormInput, LayoutGrid, CheckSquare, Palette } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'
import { MistLogo, MistOfficeLogo } from '../components/Logo'

const products = [
  { id: 'miston', name: 'Miston', icon: MessageCircle, color: 'from-brand-blue to-brand-cyan', ua: 'Сучасний месенджер для повідомлень, дзвінків, груп і спільнот.', en: 'A modern messenger for messages, calls, groups, and communities.' },
  { id: 'vidist', name: 'Vidist', icon: Play, color: 'from-brand-purple to-pink-500', ua: 'Соціальна мережа для публікацій, спілкування та відкриття нового.', en: 'A social network for posts, communication, and discovery.' },
  { id: 'office', name: 'MIST Office', icon: FileText, color: 'from-brand-cyan to-brand-blue', ua: 'Офісний пакет для створення документів, таблиць, презентацій та спільної роботи.', en: 'An office suite for documents, spreadsheets, presentations, and collaboration.' },
  { id: 'miai', name: 'miAI', icon: Brain, color: 'from-brand-purple to-brand-blue', ua: 'Штучний інтелект MIST для відповідей на запитання, творчості, навчання та роботи.', en: 'MIST AI for answers, creativity, learning, and work.' },
]

const officeApps = [
  { icon: FileText, ua: 'MIST Write — текстові документи.', en: 'MIST Write — text documents.' },
  { icon: LayoutGrid, ua: 'MIST Grid — електронні таблиці.', en: 'MIST Grid — spreadsheets.' },
  { icon: Sparkles, ua: 'MIST Present — презентації.', en: 'MIST Present — presentations.' },
  { icon: Mail, ua: 'MIST Mail — електронна пошта.', en: 'MIST Mail — email.' },
  { icon: NotebookPen, ua: 'MIST Notes — нотатки.', en: 'MIST Notes — notes.' },
  { icon: Cloud, ua: 'MIST Cloud — хмарне сховище.', en: 'MIST Cloud — cloud storage.' },
  { icon: Database, ua: 'MIST Base — бази даних.', en: 'MIST Base — databases.' },
  { icon: BookOpen, ua: 'MIST Publish — публікації.', en: 'MIST Publish — publishing.' },
  { icon: Workflow, ua: 'MIST Diagram — діаграми та схеми.', en: 'MIST Diagram — diagrams and schemes.' },
  { icon: Users, ua: 'MIST Connect — комунікація.', en: 'MIST Connect — communication.' },
  { icon: FormInput, ua: 'MIST Forms — форми та опитування.', en: 'MIST Forms — forms and surveys.' },
  { icon: LayoutGrid, ua: 'MIST Space — робочий простір.', en: 'MIST Space — workspace.' },
  { icon: CheckSquare, ua: 'MIST Tasks — завдання.', en: 'MIST Tasks — tasks.' },
  { icon: Palette, ua: 'MIST Studio — творчі інструменти.', en: 'MIST Studio — creative tools.' },
  { icon: BarChart3, ua: 'MIST Analytics — аналітика.', en: 'MIST Analytics — analytics.' },
]

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square max-w-[560px] w-full">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-blue/20 via-brand-cyan/10 to-brand-purple/25 blur-3xl" />
      <div className="absolute inset-[10%] rounded-[40px] border border-white/70 bg-white/60 backdrop-blur-xl shadow-soft" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-40 w-40 sm:h-52 sm:w-52 items-center justify-center rounded-[36px] bg-white shadow-glow border border-slate-100">
          <MistLogo size={110} />
        </div>
      </div>
      {[
        { label: 'Miston', Icon: MessageCircle, pos: 'left-[4%] top-[14%]', c: 'from-brand-blue to-brand-cyan' },
        { label: 'Vidist', Icon: Play, pos: 'right-[4%] top-[18%]', c: 'from-brand-purple to-pink-500' },
        { label: 'Office', Icon: FileText, pos: 'left-[8%] bottom-[14%]', c: 'from-brand-cyan to-brand-blue' },
        { label: 'miAI', Icon: Brain, pos: 'right-[8%] bottom-[12%]', c: 'from-brand-purple to-brand-blue' },
      ].map((f) => (
        <div key={f.label} className={`absolute ${f.pos} flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-card backdrop-blur`}>
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${f.c} text-white`}><f.Icon size={18} /></div>
          <span className="text-sm font-semibold text-slate-800">{f.label}</span>
        </div>
      ))}
    </div>
  )
}

export function HomePage() {
  const { lang, t } = useI18n()
  return (
    <div>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(32,212,242,0.16),_transparent_45%),radial-gradient(ellipse_at_bottom_right,_rgba(129,43,255,0.16),_transparent_40%),linear-gradient(to_bottom,#f5f7fb,#ffffff)]">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-cyan" /> MIST Ecosystem
            </p>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-brand-dark sm:text-5xl lg:text-6xl leading-[1.08]">{t('hero.title')}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{t('hero.lead')}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#ecosystem" className="btn-primary !bg-brand-blue hover:!bg-[#0757d6]">{t('hero.cta1')} <ArrowRight size={16} /></a>
              <Link to="/account?mode=signup" className="btn-secondary">{t('hero.cta2')}</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><Shield size={16} className="text-brand-blue" /> {lang === 'ua' ? 'Єдиний акаунт' : 'One account'}</span>
              <span className="inline-flex items-center gap-2"><Sparkles size={16} className="text-brand-purple" /> {lang === 'ua' ? 'Сучасні продукти' : 'Modern products'}</span>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section id="ecosystem" className="py-20 scroll-mt-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="section-kicker">{t('eco.title')}</p>
            <h2 className="section-title">{lang === 'ua' ? 'Чотири продукти. Один досвід.' : 'Four products. One experience.'}</h2>
            <p className="section-lead">{t('eco.lead')}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map(p => {
              const Icon = p.icon
              return (
                <div key={p.id} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${p.color} text-white`}>
                    {p.id === 'office' ? <MistOfficeLogo size={28} /> : <Icon size={22} />}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{p.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{lang === 'ua' ? p.ua : p.en}</p>
                  <div className="mt-6 flex items-center gap-4">
                    <Link to={`/products#${p.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-[#0757d6]">{t('common.learnMore')} <ArrowRight size={15} /></Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-brand-gray py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[1fr,1.2fr] items-start">
            <div>
              <div className="inline-flex items-center gap-3 rounded-2xl bg-white border border-slate-200 px-4 py-3 shadow-sm">
                <MistOfficeLogo size={36} />
                <span className="font-semibold text-brand-dark">MIST Office</span>
              </div>
              <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-brand-dark">{t('office.title')}</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">{t('office.lead')}</p>
              <Link to="/products#office" className="btn-primary !bg-brand-blue hover:!bg-[#0757d6] mt-8">{lang === 'ua' ? 'Перейти до MIST Office' : 'Go to MIST Office'} <ArrowRight size={16} /></Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {officeApps.map((app) => {
                const Icon = app.icon
                const text = lang === 'ua' ? app.ua : app.en
                const [name, desc] = text.split(' — ')
                return (
                  <div key={name} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/10 to-brand-purple/10 text-brand-blue"><Icon size={18} /></div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{name}</div>
                        <div className="mt-1 text-xs leading-6 text-slate-500">{desc}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 items-center">
          <div className="rounded-[32px] bg-gradient-to-br from-brand-blue via-[#4a7dff] to-brand-purple p-8 sm:p-10 text-white shadow-glow">
            <p className="text-sm font-semibold tracking-[.18em] uppercase text-white/80">MIST Account</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">{t('account.title')}</h2>
            <p className="mt-4 text-white/85 leading-8 max-w-lg">{t('account.lead')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/account?mode=signup" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-dark hover:bg-slate-100">{t('account.create')}</Link>
              <Link to="/account?mode=login" className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">{t('account.login')}</Link>
            </div>
          </div>
          <div>
            <p className="section-kicker">SSO</p>
            <h3 className="section-title">{lang === 'ua' ? 'Єдиний вхід для всієї екосистеми' : 'Single sign-on for the whole ecosystem'}</h3>
            <p className="section-lead">{lang === 'ua' ? 'MIST Account створюється для централізованого доступу до Miston, Vidist, MIST Office та miAI. Інтеграція єдиного входу підключається на рівні серверної авторизації.' : 'MIST Account is designed for centralized access to Miston, Vidist, MIST Office, and miAI. Single sign-on is connected at the server authorization layer.'}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {['Miston', 'Vidist', 'MIST Office', 'miAI'].map(name => (
                <div key={name} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-medium text-slate-800 shadow-sm">{name}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-gray py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="section-kicker">MIST Turbo</p>
            <h2 className="section-title">{t('turbo.title')}</h2>
            <p className="section-lead">{lang === 'ua' ? 'Преміальна підписка для розширених можливостей екосистеми MIST.' : 'A premium subscription for expanded capabilities across the MIST ecosystem.'}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-card"><div className="text-sm text-slate-500">{lang==='ua'?'Місяць':'Monthly'}</div><div className="mt-1 text-3xl font-bold text-slate-900">299 грн</div></div>
              <div className="rounded-2xl border border-brand-blue/20 bg-white px-6 py-5 shadow-card ring-1 ring-brand-blue/10"><div className="text-sm text-slate-500">{lang==='ua'?'Рік':'Yearly'}</div><div className="mt-1 text-3xl font-bold text-slate-900">3299 грн</div></div>
            </div>
            <Link to="/turbo" className="btn-primary !bg-brand-dark hover:!bg-slate-800 mt-8">{t('turbo.cta')} <ArrowRight size={16} /></Link>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-lg font-semibold text-slate-900">{lang==='ua'?'Що включає підписка':'What the plan includes'}</h3>
            <ul className="mt-6 space-y-4">
              {['Miston Turbo', 'Vidist Turbo', 'MIST Office Turbo', 'miAI Turbo'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-slate-700"><span className="h-8 w-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center"><Sparkles size={15} /></span>{item}</li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-6 text-slate-500">{lang==='ua'?'Оплата буде доступна після підключення платіжного сервісу. Без підтвердженої інтеграції реальне списання не виконується.':'Payment will be available after a payment provider is connected. No real charge is made without a confirmed integration.'}</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page text-center max-w-3xl">
          <p className="section-kicker">{lang==='ua'?'Про MIST':'About MIST'}</p>
          <h2 className="section-title">{t('about.title')}</h2>
          <p className="section-lead">{lang==='ua'?'MIST будує єдину екосистему, де технології допомагають людям спілкуватися, працювати, навчатися й творити — просто, красиво та доступно.':'MIST is building a unified ecosystem where technology helps people communicate, work, learn, and create — simply, beautifully, and accessibly.'}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {['Інновації','Простота','Єдність','Доступність','Технології для кожного'].map((v, i) => {
              const en = ['Innovation','Simplicity','Unity','Accessibility','Technology for everyone'][i]
              return <span key={v} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">{lang==='ua'?v:en}</span>
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
