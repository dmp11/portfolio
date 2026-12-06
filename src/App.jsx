import { useEffect, useRef, useState } from 'react';

// SECTION: Icons
const Icon = ({ children, className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const SunIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
  </Icon>
);

const MoonIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </Icon>
);

const CodeIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
  </Icon>
);

const ArrowUpRightIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Icon>
);

const ArrowDownIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M12 5v14M19 12l-7 7-7-7" />
  </Icon>
);

const CheckIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m5 12 4 4L19 6" />
  </Icon>
);

const SparklesIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
    <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
  </Icon>
);

const UserIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M20 21a8 8 0 0 0-16 0" />
    <circle cx="12" cy="7" r="4" />
  </Icon>
);

const GithubIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-6 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </Icon>
);

const TelegramIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </Icon>
);

const MailIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Icon>
);

const MenuIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);

const CloseIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
);

const MonitorIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </Icon>
);

const LayoutIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M9 21V9" />
  </Icon>
);

const CloudIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.3 9.3 4 4 0 0 0 7 17.9" />
    <path d="M12 12v7M9 16l3 3 3-3" />
  </Icon>
);

const BoltIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
  </Icon>
);

// SECTION: Data
const projectsData = {
  ognebor: {
    projectName: 'ognebor',
    stack: ['Electron', 'React', 'TypeScript', 'Vite'],
    task: 'Десктопный калькулятор с офлайн-работой, историей вычислений и быстрым вводом с клавиатуры. Нужен был аккуратный инструмент, который не отвлекает и запускается без браузера.',
    solution: [
      'Спроектировал окно приложения и горячие клавиши под сценарий «открыл и посчитал».',
      'Собрал вычислительное ядро с обработкой ошибок и историей последних операций.',
      'Настроил сборку Electron + Vite и упаковку приложения под Windows.',
      'Добавил тёмную тему и сохранение настроек между запусками.',
    ],
    aiRole: [
      'Сгенерировал каркас Electron-приложения и конфигурацию сборки.',
      'Подготовил базовые компоненты калькулятора и стили.',
      'Предложил обработку крайних случаев в вычислениях.',
    ],
    myRole: [
      'Сформулировал требования и сценарии использования.',
      'Переписал логику ввода и исправил ошибки округления.',
      'Проверил сборку на Windows и поправил поведение окна.',
      'Свёл интерфейс к единой сетке и убрал лишние элементы.',
    ],
    demoLink: '#',
    githubLink: '#',
  },
  'habittrack-mvp': {
    projectName: 'habittrack-mvp',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind'],
    task: 'MVP трекера привычек с регистрацией, ежедневными отметками и статистикой серий. Цель — проверить идею на реальных пользователях за короткий срок.',
    solution: [
      'Реализовал регистрацию и авторизацию по JWT.',
      'Сделал API привычек и отметок с валидацией на сервере.',
      'Собрал дашборд со streak-статистикой и календарём.',
      'Развернул клиент и сервер и подготовил демо-данные.',
    ],
    aiRole: [
      'Сгенерировал CRUD-эндпоинты и схемы валидации.',
      'Собрал черновые компоненты дашборда и календаря.',
      'Написал заготовки тестов и миграций.',
    ],
    myRole: [
      'Продумал модель данных и связи между сущностями.',
      'Переписал авторизацию и закрыл дыры в доступе к привычкам.',
      'Оптимизировал запросы статистики и убрал N+1.',
      'Провёл ручное тестирование основных сценариев.',
    ],
    demoLink: '#',
    githubLink: '#',
  },
  dentalux: {
    projectName: 'dentalux',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    task: 'Лендинг стоматологии с записью на приём, прайсом и блоком врачей. Нужен был современный сайт, которому доверяют пациенты.',
    solution: [
      'Собрал адаптивный лендинг с акцентом на запись на приём.',
      'Сделал секции услуг, врачей и отзывов с понятной иерархией.',
      'Добавил форму записи с валидацией и состояниями отправки.',
      'Оптимизировал загрузку, изображения и SEO-метаданные.',
    ],
    aiRole: [
      'Сгенерировал первую версию секций и сетку карточек.',
      'Предложил варианты заголовков и структуру блоков.',
      'Подготовил анимации появления и адаптивные брейкпоинты.',
    ],
    myRole: [
      'Собрал референсы и определил визуальный язык.',
      'Переработал тексты под реальную клинику и тон общения.',
      'Довёл формы и доступность до рабочего состояния.',
      'Проверил вёрстку на мобильных и исправил переносы.',
    ],
    demoLink: '#',
    githubLink: '#',
  },
};

const projectMarks = {
  ognebor: 'OG',
  'habittrack-mvp': 'HT',
  dentalux: 'DX',
};

const navLinks = [
  { href: '#about', label: 'Обо мне' },
  { href: '#cases', label: 'Кейсы' },
  { href: '#services', label: 'Услуги' },
  { href: '#process', label: 'Процесс' },
  { href: '#contact', label: 'Контакты' },
];

const principles = [
  {
    title: 'Промпт — это ТЗ',
    text: 'Формулирую контекст, ограничения и критерии готовности до первой генерации.',
  },
  {
    title: 'Ревью каждого диффа',
    text: 'Не принимаю код, который не могу объяснить, воспроизвести и протестировать.',
  },
  {
    title: 'Архитектура — на мне',
    text: 'ИИ предлагает варианты, но структуру, данные и границы решения выбираю я.',
  },
];

const servicesData = [
  {
    title: 'Разработка MVP на React + Node.js',
    description: 'От идеи до рабочего прототипа: интерфейс, API, авторизация и деплой.',
    icon: CodeIcon,
  },
  {
    title: 'Создание десктоп-приложений (Electron/Tauri)',
    description: 'Кроссплатформенные приложения с нативным окном и офлайн-режимом.',
    icon: MonitorIcon,
  },
  {
    title: 'Вёрстка лендингов и адаптивных страниц',
    description: 'Mobile-first вёрстка, доступность, аккуратные анимации и состояния.',
    icon: LayoutIcon,
  },
  {
    title: 'Интеграции с внешними API и облачными хранилищами',
    description: 'Подключение сервисов, CRM, платежей, карт и хранение файлов в облаке.',
    icon: CloudIcon,
  },
  {
    title: 'Автоматизации и скрипты',
    description: 'Рутину — машине: парсинг, отчёты, синхронизация данных и небольшие боты.',
    icon: BoltIcon,
  },
];

const processSteps = [
  {
    title: 'Брифинг',
    description: 'Фиксируем цель, аудиторию и критерии готовности. Без этого ИИ бесполезен.',
  },
  {
    title: 'Промпт-сессия',
    description: 'Разбиваю задачу на шаги, готовлю контекст и точные промпты для агента.',
  },
  {
    title: 'Разработка',
    description: 'Собираю каркас с ИИ и вручную довожу логику, стили и состояния до продакшена.',
  },
  {
    title: 'Ревью и тесты',
    description: 'Читаю каждый дифф, проверяю крайние случаи и гоняю сценарии на устройстве.',
  },
  {
    title: 'Передача',
    description: 'Отдаю код, инструкции по запуску и честный отчёт: что сделал ИИ, а что я.',
  },
];

const buttonPrimary =
  'inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-sm transition duration-300 hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg';

const buttonSecondary =
  'inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card/70 px-5 py-3 text-sm font-semibold text-ink backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg';

// SECTION: Theme
function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';

  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (error) {
    // localStorage may be unavailable in private mode.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;

    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch (error) {
      // Ignore storage errors.
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0F1115' : '#FFFFFF');
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  return [theme, toggleTheme];
}

// SECTION: Shared UI
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div className={`flex items-center gap-2 ${centered ? 'justify-center' : ''}`}>
        <span className="h-px w-6 bg-accent" aria-hidden="true" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-text">{eyebrow}</p>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
      )}
    </div>
  );
}

function Section({ id, eyebrow, title, description, children, align = 'left' }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align={align} />
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}

function ThemeToggle({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={isDark ? 'Светлая тема' : 'Тёмная тема'}
      className="relative inline-flex h-9 w-[72px] shrink-0 items-center rounded-full border border-line bg-surface p-1 transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 h-7 w-7 rounded-full bg-accent shadow-sm transition-transform duration-300 ${
          isDark ? 'translate-x-8' : 'translate-x-0'
        }`}
      />
      <span
        className={`relative z-10 grid h-7 w-7 place-items-center transition-colors ${
          isDark ? 'text-muted' : 'text-accent-ink'
        }`}
      >
        <SunIcon className="h-4 w-4" />
      </span>
      <span
        className={`relative z-10 grid h-7 w-7 place-items-center transition-colors ${
          isDark ? 'text-accent-ink' : 'text-muted'
        }`}
      >
        <MoonIcon className="h-4 w-4" />
      </span>
      <span className="sr-only">{isDark ? 'Тёмная тема включена' : 'Светлая тема включена'}</span>
    </button>
  );
}

// SECTION: Header
function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-accent-ink shadow-sm transition-transform duration-300 group-hover:rotate-6">
            <CodeIcon className="h-[18px] w-[18px]" />
          </span>
          <span className="leading-none">
            <span className="block text-[15px] font-semibold tracking-tight">vibe.dev</span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-muted">
              portfolio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink sm:inline-flex"
          >
            Связаться
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent/40 md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Мобильная навигация"
          className="animate-fade-up border-t border-line bg-bg/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  {link.label}
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

// SECTION: Hero
function TraceRow({ label, text, value, width, tone }) {
  const isAi = tone === 'ai';

  return (
    <div className="rounded-xl border border-line bg-surface/60 p-3">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
            isAi ? 'bg-accent/10 text-accent-text' : 'bg-ink/5 text-ink'
          }`}
        >
          {label}
        </span>
        <span className="font-mono text-[10px] text-muted">{value}</span>
      </div>
      <p className="mt-2 text-xs leading-snug text-muted">{text}</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
        <div
          className={`h-full rounded-full ${isAi ? 'bg-accent/60' : 'bg-accent'} ${width}`}
        />
      </div>
    </div>
  );
}

function HeroPanel() {
  return (
    <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:220ms] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-accent/10 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card/80 shadow-soft backdrop-blur-sm dark:shadow-glow">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <span className="font-mono text-[11px] text-muted">ai-trace.md</span>
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent-text">
            live
          </span>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              human in the loop
            </p>
            <p className="mt-2 text-lg font-semibold tracking-tight">Честный ИИ-след</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Каждый кейс показывает, где работал агент, а где начинается моя ответственность.
            </p>
          </div>

          <div className="space-y-2.5">
            <TraceRow
              label="ИИ"
              text="каркас, черновики UI, заготовки тестов"
              value="3 шага"
              width="w-3/5"
              tone="ai"
            />
            <TraceRow
              label="Я"
              text="архитектура, ревью, логика, релиз"
              value="4 шага"
              width="w-4/5"
              tone="me"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-line bg-surface/60 p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">commit</p>
              <p className="mt-1 text-sm font-semibold">3 / 3 shipped</p>
            </div>
            <div className="rounded-xl border border-line bg-surface/60 p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">reviews</p>
              <p className="mt-1 text-sm font-semibold">100% diff read</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-line bg-surface/50 px-5 py-3 font-mono text-[10px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          no hidden prompts · no copy-paste
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 shadow-lg sm:flex">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-accent/10 text-accent-text">
          <UserIcon className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted">контроль</p>
          <p className="text-xs font-semibold">остаётся за мной</p>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-28 lg:pt-28">
        <div>
          <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Открыт к junior-проектам и стажировке
          </div>

          <h1 className="mt-6 animate-fade-up text-[2.6rem] font-bold leading-[1.04] tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-[4.2rem]">
            Делаю интерфейсы, где <span className="text-gradient">ИИ ускоряет</span>, а решения
            принимаю я.
          </h1>

          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-muted [animation-delay:140ms] sm:text-lg">
            Портфолио начинающего разработчика. Три кейса с честным ИИ-следом: что сгенерировал
            агент, что я проверил и довёл руками.
          </p>

          <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:200ms] sm:flex-row">
            <a href="#cases" className={buttonPrimary}>
              Смотреть кейсы
              <ArrowDownIcon className="h-4 w-4" />
            </a>
            <a href="#contact" className={buttonSecondary}>
              Обсудить проект
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-10 grid max-w-md animate-fade-up grid-cols-3 gap-4 border-t border-line pt-6 [animation-delay:260ms]">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">Проектов</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight">3</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">Этапов</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight">5</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">Прозрачность</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight">100%</dd>
            </div>
          </dl>
        </div>

        <HeroPanel />
      </div>
    </section>
  );
}

// SECTION: About
function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 — Обо мне"
          title={
            <>
              ИИ пишет черновик.
              <br className="hidden sm:block" /> Я отвечаю за результат.
            </>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-4 -top-8 font-serif text-7xl leading-none text-accent-text/20"
            >
              “
            </span>
            <p className="relative text-lg leading-relaxed text-ink sm:text-xl">
              Я начинающий разработчик, который осознанно использует ИИ как часть рабочего
              процесса. Для меня вайб-кодинг — это не про “скопировать и вставить”, а про умение
              формулировать точные задачи агенту, проверять и дорабатывать результат, а также
              держать архитектуру под контролем. Люблю понятные интерфейсы, чистый код и прозрачные
              процессы.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                vibe.dev · human in the loop
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="group flex gap-4 rounded-2xl border border-line bg-card/60 p-5 transition-colors hover:border-accent/40 hover:bg-card"
              >
                <span className="font-mono text-xs text-accent-text">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">{principle.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{principle.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// SECTION: Cases
function RoleColumn({ title, items, tone }) {
  const isAi = tone === 'ai';

  return (
    <div
      className={`rounded-xl border p-3 ${
        isAi ? 'border-accent/25 bg-accent/[0.07]' : 'border-line bg-surface/70'
      }`}
    >
      <div
        className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider ${
          isAi ? 'text-accent-text' : 'text-ink'
        }`}
      >
        {isAi ? <SparklesIcon className="h-3.5 w-3.5" /> : <UserIcon className="h-3.5 w-3.5" />}
        <span>{title}</span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex gap-1.5 text-[11px] leading-[1.45] text-muted">
            <span
              className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                isAi ? 'bg-accent' : 'bg-muted'
              }`}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CaseCard({ project, index }) {
  return (
    <article
      aria-labelledby={`case-title-${project.projectName}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-card/80 p-5 shadow-soft backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 dark:border-white/10 dark:bg-white/5 dark:hover:border-accent/60 dark:hover:shadow-glow sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            case {String(index + 1).padStart(2, '0')}
          </p>
          <h3
            id={`case-title-${project.projectName}`}
            className="mt-2 text-xl font-semibold tracking-tight"
          >
            {project.projectName}
          </h3>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 font-mono text-xs font-semibold text-accent-text">
          {projectMarks[project.projectName]}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-md border border-line bg-surface px-2 py-1 text-[11px] text-muted"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Задача</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.task}</p>
      </div>

      <div className="mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Решение</p>
        <ul className="mt-2 space-y-1.5">
          {project.solution.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-snug text-muted">
              <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">ИИ vs Я</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <RoleColumn title="Роль ИИ" items={project.aiRole} tone="ai" />
          <RoleColumn title="Моя роль" items={project.myRole} tone="me" />
        </div>
      </div>

      <div className="mt-5 flex gap-2 border-t border-line pt-4">
        <a
          href={project.demoLink}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-transparent bg-accent px-3 py-2 text-xs font-semibold text-accent-ink transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          Demo
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={project.githubLink}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink transition hover:border-accent/50 hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          GitHub
          <GithubIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

function CaseStudyGrid() {
  return (
    <Section
      id="cases"
      eyebrow="02 — Кейсы"
      title="Три проекта с прозрачным ИИ-следом"
      description="В каждом кейсе — задача, решение и честное разделение: что сделал агент, а что я вручную."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.values(projectsData).map((project, index) => (
          <Reveal key={project.projectName} delay={index * 90} className="h-full">
            <CaseCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// SECTION: Services
function ServicesSection() {
  return (
    <Section
      id="services"
      eyebrow="03 — Услуги"
      title="Что могу взять на себя"
      description="Без цен и обещаний «всё под ключ». Ниже — задачи, которые реально закрываю."
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-card/60">
        {servicesData.map((service, index) => {
          const ServiceIcon = service.icon;

          return (
            <div
              key={service.title}
              className="group flex items-start gap-4 border-b border-line p-5 transition-colors last:border-b-0 hover:bg-surface/70 sm:items-center sm:gap-6 sm:p-6"
            >
              <span className="mt-0.5 font-mono text-xs text-muted sm:mt-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-muted transition-colors group-hover:border-accent/30 group-hover:bg-accent/10 group-hover:text-accent-text">
                <ServiceIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{service.description}</p>
              </div>
              <ArrowUpRightIcon className="mt-1 hidden h-4 w-4 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text sm:mt-0 sm:block" />
            </div>
          );
        })}
      </div>
    </Section>
  );
}

// SECTION: Process
function ProcessSection() {
  return (
    <Section
      id="process"
      eyebrow="04 — Процесс"
      title="Пять этапов без чёрных ящиков"
      description="Понятный маршрут от первого брифинга до передачи кода и честного отчёта."
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-4 hidden h-px bg-gradient-to-r from-accent/60 via-accent/30 to-transparent lg:block"
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <li key={step.title} className="relative">
              <Reveal delay={index * 70} className="h-full">
                <div className="group flex h-full flex-col">
                  <div className="relative z-10 flex items-center gap-2">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-accent/40 bg-bg font-mono text-[11px] font-semibold text-accent-text shadow-sm transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/60 lg:hidden" aria-hidden="true" />
                  </div>

                  <div className="mt-4 flex-1 rounded-2xl border border-line bg-card/60 p-5 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:bg-card">
                    <h3 className="text-sm font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

// SECTION: Contact
function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-card/70 px-6 py-12 text-center shadow-soft backdrop-blur-sm sm:px-10 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -top-32 mx-auto h-64 w-[36rem] max-w-full rounded-full bg-accent/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-grid opacity-30"
          />

          <div className="relative">
            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-text">
                05 — Контакты
              </p>
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Готов обсудить ваш проект
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Расскажите задачу — предложу план, сроки и честно скажу, где ИИ ускорит работу, а где
              нужен ручной контроль.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#" className={buttonPrimary}>
                Telegram
                <TelegramIcon className="h-4 w-4" />
              </a>
              <a href="#" className={buttonSecondary}>
                Email
                <MailIcon className="h-4 w-4" />
              </a>
              <a href="#" className={buttonSecondary}>
                Форма заявки
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-6 text-xs text-muted">
              Отвечаю в течение 24 часов · Удалённо · Русский / English
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// SECTION: Footer
function Footer() {
  return (
    <footer className="border-t border-line/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent text-accent-ink">
            <CodeIcon className="h-3.5 w-3.5" />
          </span>
          <p className="text-xs text-muted">© 2026 vibe.dev · портфолио с открытым ИИ-следом</p>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-muted">
          <span>React · Vite · Tailwind</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 transition-colors hover:border-accent/40 hover:text-accent-text"
          >
            Наверх ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

// SECTION: App
export default function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#cases"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        Перейти к кейсам
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection />
        <AboutSection />
        <CaseStudyGrid />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
