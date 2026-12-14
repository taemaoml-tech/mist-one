import { Building2, Globe, HeartHandshake, Sparkles } from 'lucide-react'

export function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-mist-50 to-white py-16 lg:py-20">
        <div className="container-page max-w-3xl">
          <p className="section-kicker">Про MIST</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">Екосистема, створена для людей</h1>
          <p className="section-lead">MIST об’єднує спілкування, соціальні можливості, інструменти для роботи та штучний інтелект у єдиному зрозумілому просторі.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            { icon: Globe, title: 'Єдина екосистема', text: 'Продукти MIST створені так, щоб доповнювати один одного та працювати в одному стилі.' },
            { icon: Sparkles, title: 'Сучасні технології', text: 'Ми поєднуємо зручний дизайн, швидкість і розумні можливості для щоденних задач.' },
            { icon: Building2, title: 'Для людей і бізнесу', text: 'MIST підходить для особистого спілкування, навчання, командної роботи та розвитку проєктів.' },
            { icon: HeartHandshake, title: 'Повноцінний безкоштовний досвід', text: 'Базові можливості мають бути корисними та доступними, а преміум — давати додаткову цінність.' },
          ].map(c => { const Icon=c.icon; return (
            <div key={c.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mist-100 text-mist-700"><Icon size={22} /></div>
              <h2 className="mt-5 text-xl font-semibold text-slate-900">{c.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{c.text}</p>
            </div>
          )})}
        </div>
      </section>
    </div>
  )
}
