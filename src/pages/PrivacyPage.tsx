export function PrivacyPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="container-page max-w-3xl">
        <p className="section-kicker">Юридична інформація</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950">Політика конфіденційності</h1>
        <div className="mt-8 space-y-6 text-slate-700 leading-8">
          <p>MIST поважає приватність користувачів. Ця сторінка описує базові принципи обробки даних для продуктів екосистеми MIST.</p>
          <section><h2 className="text-xl font-semibold text-slate-900">Які дані можуть оброблятися</h2><p className="mt-2">Дані акаунта, контактна інформація, технічні дані пристрою та інформація, необхідна для роботи сервісів MIST.</p></section>
          <section><h2 className="text-xl font-semibold text-slate-900">Мета обробки</h2><p className="mt-2">Надання доступу до продуктів, безпека акаунта, підтримка користувачів і покращення якості сервісів.</p></section>
          <section><h2 className="text-xl font-semibold text-slate-900">MIST Account</h2><p className="mt-2">Єдиний акаунт MIST призначений для доступу до Miston, Vidist, MIST Office та miAI. Конкретні механізми авторизації та обробки даних будуть вказані після запуску відповідних сервісів.</p></section>
          <section><h2 className="text-xl font-semibold text-slate-900">Контакт</h2><p className="mt-2">З питань конфіденційності звертайтеся через сторінку підтримки MIST.</p></section>
        </div>
      </div>
    </div>
  )
}
