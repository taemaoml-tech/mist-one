# MIST — Official Website

🌐 **Live website:** [Відкрити MIST](https://taemaoml-tech.github.io/mist-one/)

> Сайт опубліковано через GitHub Pages (гілка `gh-pages`). Якщо посилання ще не відкривається одразу — зачекайте 1–2 хвилини після деплою.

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

Сайт опубліковано:
- Репозиторій: `https://github.com/taemaoml-tech/mist-one`
- GitHub Pages: **Settings → Pages → Source** = `Deploy from a branch`, branch `gh-pages` / `/ (root)`
- Публічний URL: `https://taemaoml-tech.github.io/mist-one/`

### Як оновити сайт (ручний деплой)

```bash
npm install
$env:BASE_PATH="/mist-one/"   # PowerShell (для project pages)
npm run build
```

Потім опублікуйте вміст `dist/` у гілку `gh-pages` (або замініть поточний процес на Actions).

### Автодеплой (опційно, GitHub Actions)

У проєкті є готовий workflow: `.github/workflows/deploy.yml` (build + deploy при push у `main`).
Щоб увімкнути його:
1. Додайте файл `.github/workflows/deploy.yml` у репозиторій (через GitHub web UI або push з токеном, що має scope `workflow`).
2. У GitHub: **Settings → Pages → Build and deployment → Source** вибрати **GitHub Actions**.
3. (Для custom domain `mist.one`) задати Actions variable `BASE_PATH=/`.

### SPA/роутинг

- `vite.config.ts` використовує `BASE_PATH`.
- `src/main.tsx` використовує `import.meta.env.BASE_URL` як `basename` для React Router.
- `public/404.html` + скрипт у `index.html` забезпечують прямі переходи на `/products`, `/turbo` тощо.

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
