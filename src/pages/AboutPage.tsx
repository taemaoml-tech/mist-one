import { useI18n } from '../i18n/I18n'
import { MistLogo } from '../components/Logo'

export function AboutPage() {
  const { lang, t } = useI18n()
  const values = lang==='ua'
    ? [['Інновації','Ми створюємо продукти, які допомагають рухатися вперед.'],['Простота','Складні технології мають бути зрозумілими та зручними.'],['Єдність','Продукти MIST працюють разом в одній екосистемі.'],['Доступність','Технології мають бути корисними для кожного.'],['Технології для кожного','MIST створює цифрові інструменти для життя, роботи й творчості.']]
    : [['Innovation','We build products that help people move forward.'],['Simplicity','Complex technology should feel clear and comfortable.'],['Unity','MIST products work together as one ecosystem.'],['Accessibility','Technology should be useful for everyone.'],['Technology for everyone','MIST creates digital tools for life, work, and creativity.']]
  return (
    <div>
      <section className="bg-[linear-gradient(to_bottom,#f5f7fb,#fff)] py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="section-kicker">{lang==='ua'?'Про MIST':'About MIST'}</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-dark">{t('about.title')}</h1>
            <p className="section-lead">{lang==='ua'?'MIST — технологічна екосистема, яка об’єднує спілкування, соціальні продукти, офісні інструменти та штучний інтелект в одному досвіді.':'MIST is a technology ecosystem that unites communication, social products, office tools, and AI in one experience.'}</p>
          </div>
          <div className="rounded-[36px] border border-slate-200 bg-white p-10 shadow-soft flex items-center justify-center min-h-[320px]">
            <div className="text-center">
              <div className="mx-auto inline-flex rounded-[32px] bg-brand-gray p-8"><MistLogo size={120} /></div>
              <div className="mt-6 text-2xl font-bold text-brand-dark">MIST</div>
              <div className="mt-2 text-sm text-slate-500">{lang==='ua'?'Єдина цифрова екосистема':'A unified digital ecosystem'}</div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {values.map(([title,text]) => (
            <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="text-lg font-semibold text-brand-dark">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
