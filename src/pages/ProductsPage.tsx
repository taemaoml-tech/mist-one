import { ArrowRight, Brain, FileText, MessageCircle, Play, Cloud, BarChart3, Mail, NotebookPen, Database, BookOpen, Workflow, Users, FormInput, LayoutGrid, CheckSquare, Palette, Sparkles } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useI18n } from '../i18n/I18n'
import { MistOfficeLogo } from '../components/Logo'

const officeApps = [
  { icon: FileText, name: 'MIST Write', ua: 'Текстові документи.', en: 'Text documents.' },
  { icon: LayoutGrid, name: 'MIST Grid', ua: 'Електронні таблиці.', en: 'Spreadsheets.' },
  { icon: Sparkles, name: 'MIST Present', ua: 'Презентації.', en: 'Presentations.' },
  { icon: Mail, name: 'MIST Mail', ua: 'Електронна пошта.', en: 'Email.' },
  { icon: NotebookPen, name: 'MIST Notes', ua: 'Нотатки.', en: 'Notes.' },
  { icon: Cloud, name: 'MIST Cloud', ua: 'Хмарне сховище.', en: 'Cloud storage.' },
  { icon: Database, name: 'MIST Base', ua: 'Бази даних.', en: 'Databases.' },
  { icon: BookOpen, name: 'MIST Publish', ua: 'Публікації.', en: 'Publishing.' },
  { icon: Workflow, name: 'MIST Diagram', ua: 'Діаграми та схеми.', en: 'Diagrams and schemes.' },
  { icon: Users, name: 'MIST Connect', ua: 'Комунікація.', en: 'Communication.' },
  { icon: FormInput, name: 'MIST Forms', ua: 'Форми та опитування.', en: 'Forms and surveys.' },
  { icon: LayoutGrid, name: 'MIST Space', ua: 'Робочий простір.', en: 'Workspace.' },
  { icon: CheckSquare, name: 'MIST Tasks', ua: 'Завдання.', en: 'Tasks.' },
  { icon: Palette, name: 'MIST Studio', ua: 'Творчі інструменти.', en: 'Creative tools.' },
  { icon: BarChart3, name: 'MIST Analytics', ua: 'Аналітика.', en: 'Analytics.' },
]

export function ProductsPage() {
  const { lang, t } = useI18n()
  const { hash } = useLocation()
  useEffect(() => { if (!hash) return; const el = document.getElementById(hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }, [hash])

  const cards = [
    { id:'miston', name:'Miston', icon: MessageCircle, color:'from-brand-blue to-brand-cyan', ua:'Сучасний месенджер для повідомлень, дзвінків, груп і спільнот.', en:'A modern messenger for messages, calls, groups, and communities.' },
    { id:'vidist', name:'Vidist', icon: Play, color:'from-brand-purple to-pink-500', ua:'Соціальна мережа для публікацій, спілкування та відкриття нового.', en:'A social network for posts, communication, and discovery.' },
    { id:'miai', name:'miAI', icon: Brain, color:'from-brand-purple to-brand-blue', ua:'Штучний інтелект MIST для відповідей на запитання, творчості, навчання та роботи.', en:'MIST AI for answers, creativity, learning, and work.' },
  ]

  return (
    <div>
      <section className="bg-[linear-gradient(to_bottom,#f5f7fb,#fff)] py-16 lg:py-20">
        <div className="container-page max-w-3xl">
          <p className="section-kicker">{lang==='ua'?'Продукти MIST':'MIST Products'}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-dark">{lang==='ua'?'Екосистема, що працює разом':'An ecosystem that works together'}</h1>
          <p className="section-lead">{lang==='ua'?'Miston, Vidist, MIST Office та miAI — продукти MIST для спілкування, контенту, роботи та ШІ.':'Miston, Vidist, MIST Office, and miAI — MIST products for communication, content, work, and AI.'}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page space-y-6">
          {cards.map((p) => { const Icon=p.icon; return (
            <div key={p.id} id={p.id} className="scroll-mt-24 grid gap-8 lg:grid-cols-2 items-center rounded-[32px] border border-slate-200 bg-white p-7 shadow-card">
              <div>
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${p.color} text-white`}><Icon size={26}/></div>
                <h2 className="mt-5 text-3xl font-bold text-brand-dark">{p.name}</h2>
                <p className="mt-4 text-slate-600 leading-8">{lang==='ua'?p.ua:p.en}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/account?mode=signup" className="btn-primary !bg-brand-blue hover:!bg-[#0757d6]">{lang==='ua'?'Приєднатися до MIST':'Join MIST'}</Link>
                  <Link to="/account" className="btn-secondary">{lang==='ua'?'Відкрити через MIST Account':'Open with MIST Account'}</Link>
                </div>
              </div>
              <div className="rounded-[28px] bg-brand-gray border border-slate-200 min-h-[260px] flex items-center justify-center p-8">
                <div className={`h-28 w-28 rounded-[28px] bg-gradient-to-br ${p.color} text-white flex items-center justify-center shadow-glow`}><Icon size={48} /></div>
              </div>
            </div>
          )})}
        </div>
      </section>

      <section id="office" className="py-16 bg-brand-gray scroll-mt-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white border border-slate-200 px-4 py-3"><MistOfficeLogo size={36} /><span className="font-semibold text-brand-dark">MIST Office</span></div>
            <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-brand-dark">{lang==='ua'?'Уся продуктивність в одному місці.':'All productivity in one place.'}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{lang==='ua'?'MIST Office об’єднує інструменти для документів, таблиць, презентацій, пошти, нотаток, командної роботи та аналітики.':'MIST Office brings together tools for documents, spreadsheets, presentations, mail, notes, teamwork, and analytics.'}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {officeApps.map(app => { const Icon=app.icon; return (
              <div key={app.name} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="h-10 w-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center"><Icon size={18}/></div>
                <div className="mt-4 text-sm font-semibold text-slate-900">{app.name}</div>
                <div className="mt-1 text-xs leading-6 text-slate-500">{lang==='ua'?app.ua:app.en}</div>
                <div className="mt-4 text-xs font-semibold text-brand-blue">{t('common.learnMore')}</div>
              </div>
            )})}
          </div>
          <div className="mt-8">
            <Link to="/account" className="btn-primary !bg-brand-blue hover:!bg-[#0757d6]">{lang==='ua'?'Перейти до MIST Office':'Go to MIST Office'} <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}
