# MIST — Official Website

🌐 **Live website:** [Відкрити MIST](https://taemaoml-tech.github.io/mist-one/)

> Посилання стане активним після успішного завершення GitHub Pages deploy (workflow `Deploy to GitHub Pages`).

Офіційний сайт екосистеми MIST (Vite + React + TypeScript + Tailwind CSS).

## Локальний запуск

```bash
npm install
npm run dev
```

Сайт відкриється на `http://localhost:5174`.

## Збірка

```bash
npm run build
npm run preview
```

## Публікація на GitHub Pages

Проєкт уже підготовлено до GitHub Pages:

- `vite.config.ts` використовує `base` з env `BASE_PATH` (для project-pages GitHub Actions передає `/<repo-name>/` автоматично).
- `src/main.tsx` використовує `import.meta.env.BASE_URL` як `basename` для React Router.
- `public/404.html` + скрипт у `index.html` забезпечують SPA-маршрутизацію (прямі переходи на `/products`, `/turbo` тощо).
- Workflow: `.github/workflows/deploy.yml` (build + deploy при push у `main` або вручну).

### Що має зробити власник репозиторію

1. Створити/відкрити GitHub репозиторій і запушити вміст папки `mist-one` у гілку `main`.
2. У GitHub: **Settings → Pages → Build and deployment → Source** вибрати **GitHub Actions**.
3. Дочекатися завершення workflow **Deploy to GitHub Pages** (вкладка Actions).
4. Перевірити реальний URL (буде показаний у середовищі `github-pages` та в логах deploy).
5. Замінити у цьому README `USERNAME` і `REPOSITORY` на реальні значення.
6. Додати той самий URL у **GitHub → About → Website**.
7. Якщо використовується власний домен `mist.one` (custom domain), у GitHub репозиторії задайте змінну **Settings → Secrets and variables → Actions → Variables**: `BASE_PATH` = `/` (і налаштуйте CNAME/DNS у GitHub Pages).

### Перевірка після публікації

- Сайт відкривається за публічним URL.
- Працюють переходи між сторінками (включно з прямим відкриттям `/products`, `/turbo`, `/account`).
- Зображення/іконки/стилі/шрифти завантажуються без 404.
- Мобільна версія відображається коректно.
- README містить правильне активне посилання.

## Структура

- `src/pages/` — сторінки (Home, Products, Turbo, Account, About, Support, Privacy, Terms)
- `src/components/` — layout, навігація, логотип
- `src/App.tsx` — маршрути
- `public/404.html` — SPA fallback для GitHub Pages

## Примітки

- MIST Account: реальна авторизація не підключена (без фейкової авторизації). На сторінці є лише демо-превʼю профілю.
- MIST Turbo: реальна оплата не підключена. Форма оформлення працює як демо-запит без транзакції.
- Форма підтримки демонстраційна до підключення бекенду.
