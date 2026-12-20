export type NavItem = { label: string; href: string };
export type Metric = { value: number; suffix?: string; label: string; note?: string };

export const site = {
  name: 'Гипербезопасность',
  shortName: 'ГБ',
  legalName: 'ООО «Гипербезопасность»', // TODO: заменить на реальные реквизиты
  tagline: 'Практическая кибербезопасность для бизнеса',
  description:
    'Пентест, аудит, защита и обучение для B2B-компаний. Находим подтверждённые уязвимости, помогаем исправить и перепроверяем результат.',
  url: 'https://samikamavov-commits.github.io/hyperbezopasnost/', // GitHub Pages; TODO: заменить на боевой домен при переезде
  locale: 'ru_RU',
  email: 'contact@hyperbezopasnost.ru', // TODO
  phone: '+7 (000) 000-00-00', // TODO
  phoneHref: 'tel:+70000000000', // TODO
  telegram: '@hyperbezopasnost', // TODO
  telegramHref: 'https://t.me/hyperbezopasnost', // TODO
  city: 'Москва', // TODO
  address: 'Москва, [адрес уточняется]', // TODO
  workHours: 'Пн–Пт, 10:00–19:00 (МСК)', // TODO: подтвердить
  responseTime: 'Ответим в ближайшее рабочее время', // честная формулировка без выдуманного SLA
  emergencyContact: 'incident@hyperbezopasnost.ru', // TODO: отдельный канал для инцидентов
  emergencyNote: 'Для срочных инцидентов — отдельный канал. Не присылайте пароли и приватные ключи в первом сообщении.',
  pgp: {
    // TODO: добавить реальный PGP-ключ и отпечаток или удалить блок
    fingerprint: '',
    keyUrl: '',
  },
  formEndpoint: (import.meta.env.VITE_LEAD_ENDPOINT as string) || '',
  socials: [] as { label: string; href: string }[],
  ogImage: 'og-image.svg',
  nav: [
    { label: 'Главная', href: '/' },
    { label: 'Услуги', href: '/services' },
    { label: 'Кейсы', href: '/cases' },
    { label: 'О компании', href: '/about' },
    { label: 'Контакты', href: '/contacts' },
  ] as NavItem[],
  // Метрики: оставлены null, чтобы не выдумывать цифры. Заполните реальными значениями — и блок появится.
  metrics: {
    enabled: false,
    items: [
      { value: 0, suffix: '+', label: 'проектов', note: 'TODO: реальное число' },
      { value: 0, suffix: '', label: 'критических находок подтверждено', note: 'TODO' },
      { value: 0, suffix: '%', label: 'проектов с ретестом', note: 'TODO' },
    ] as Metric[],
  },
  legal: {
    inn: '[ИНН]', // TODO
    ogrn: '[ОГРН]', // TODO
    privacyNote: 'Шаблон политики конфиденциальности требует проверки юристом перед публикацией.',
  },
} as const;

export type Site = typeof site;
