# vibe.dev — портфолио с открытым ИИ-следом

**Live:** https://dmp11.github.io/portfolio/

Одностраничное портфолио на React + Vite + Tailwind CSS с двумя темами: **Light** (строгий минимализм) и **Dark** (неоновый технологичный акцент). Тема переключается в шапке, сохраняется в `localStorage` и учитывает системную настройку при первом визите.

## Запуск

```bash
npm install
npm run dev
```

Сборка и предпросмотр:

```bash
npm run build
npm run preview
```

## Зависимости

```bash
npm install react react-dom
npm install -D vite @vitejs/plugin-react tailwindcss postcss autoprefixer
```

Версии уже зафиксированы в `package.json`: React 18, Vite 8, Tailwind CSS 3.

## Структура

```
.
├─ index.html          # точка входа, inline-скрипт темы без мигания
├─ tailwind.config.js  # цвета на CSS-переменных, анимации
├─ postcss.config.js
├─ vite.config.js
└─ src
   ├─ App.jsx          # все данные и компоненты (Header, Hero, About, Cases, Services, Process, Contact, Footer)
   ├─ index.css        # темы через CSS-переменные, reveal-анимация, утилиты
   └─ main.jsx
```

## Что реализовано

- `projectsData` с кейсами `ognebor`, `habittrack-mvp`, `dentalux`: задача, решение, роль ИИ и личная роль.
- Inter подключён через Google Fonts; Hero использует точечную сетку (dot grid) как декоративный фон.
- Сетка кейсов 1 → 2 → 3 колонки (mobile → tablet → desktop).
- Блок «ИИ vs Я» в каждой карточке — прозрачное разделение работы.
- Секции услуг (5) и процесса (5 этапов) — процесс оформлен горизонтальной лентой с нумерованными точками.
- Появление карточек при скролле через `IntersectionObserver` + CSS.
- Темы на CSS-переменных: Light `#FFFFFF / #1F2937 / #2563EB`, Dark `#0F1115 / #F3F4F6 / #A855F7`.
- Полупрозрачные карточки кейсов в тёмной теме (`bg-white/5`, `border-white/10`), неоновая рамка и glow при наведении.
- Адаптивность mobile-first, доступные фокус-состояния и `prefers-reduced-motion`.
- Ссылки Demo / GitHub / контактов — заглушки `#`, замените на реальные.

## Если собирать с нуля

```bash
npm create vite@latest my-portfolio -- --template react
cd my-portfolio
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Затем скопируйте файлы проекта (как минимум `src/App.jsx`, `src/index.css`, `tailwind.config.js`, `postcss.config.js`).

## Деплой

Пуш в `main` запускает GitHub Actions (`.github/workflows/deploy.yml`): сборка через `npm ci && npm run build` и публикация `dist` на GitHub Pages.
