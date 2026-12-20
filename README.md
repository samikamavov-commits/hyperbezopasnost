# Гипербезопасность — сайт

Многостраничный сайт для компании «Гипербезопасность» (практическая кибербезопасность для B2B).

## Стек
- React + TypeScript + Vite
- React Router (BrowserRouter, отдельные маршруты)
- Tailwind CSS v4 (подключён) + CSS-переменные/кастомные стили
- lucide-react для иконок
- motion (установлен, доступен для расширения)

## Запуск

```bash
npm install
npm run dev
```

Проверки и сборка:

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Деплой на GitHub Pages

Сайт автоматически собирается и публикуется через GitHub Actions (`.github/workflows/deploy.yml`) при каждом пуше в `main`.

- Публичный URL: https://samikamavov-commits.github.io/hyperbezopasnost/
- В репозитории: Settings → Pages → Source = **GitHub Actions**.
- `vite.config.ts` → `base: '/hyperbezopasnost/'`, в `src/App.tsx` роутер получает `basename` из `import.meta.env.BASE_URL`. При переезде на собственный домен в корень поменяйте `base` на `'/'` и обновите `site.url` в `src/data/site.ts`.
- Для клиентских маршрутов (`/services`, `/cases` и т.д.) при сборке создаётся `dist/404.html` — копия `index.html`, чтобы прямые ссылки на внутренние страницы работали на GitHub Pages.

## Страницы
- `/` — главная
- `/services` — услуги
- `/cases` — кейсы
- `/about` — о компании
- `/contacts` — контакты и форма заявки
- `/privacy` — политика конфиденциальности (шаблон, требует проверки юристом)
- `*` — 404

## Где менять контент
Весь контент вынесен в конфиги:

- `src/data/site.ts` — название, контакты, навигация, соцсети, метрики (выключены по умолчанию), endpoint формы.
- `src/data/services.ts` — услуги, категории, тексты.
- `src/data/cases.ts` — кейсы (помечены `demo: true`; перед публикацией заменить на реальные согласованные).
- `src/data/team.ts` — команда (плейсхолдеры).
- `src/data/faq.ts` — FAQ.
- `src/data/legal.ts` — юрлицо и реквизиты.

## Что обязательно заменить перед публикацией
1. Домен в `src/data/site.ts`, `public/robots.txt`, `public/sitemap.xml`, `public/.well-known/security.txt`.
2. Реальные контакты, реквизиты (ИНН/ОГРН), адрес, Telegram/телефон.
3. Endpoint формы: переменная `VITE_LEAD_ENDPOINT` (см. `.env.example`). Без него форма работает в честном демо-режиме и **не отправляет** данные.
4. Команду (`src/data/team.ts`) — реальные имена/фото/опыт или удалить блок.
5. Кейсы — заменить демо на согласованные реальные или скрыть.
6. Метрики на главной: включить `metrics.enabled = true` только с подтверждёнными цифрами.
7. Политику конфиденциальности (`src/pages/Privacy.tsx` / `src/data/legal.ts`) — проверить у юриста.
8. `public/.well-known/security.txt` — реальный контакт для responsible disclosure.
9. OG-изображение (`public/og-image.svg`) при необходимости заменить на брендированный PNG 1200×630.

## Форма
Адаптер отправки: `src/lib/submitLead.ts`.
- Если `VITE_LEAD_ENDPOINT` пустой — форма показывает честное сообщение о демо-режиме.
- Если endpoint задан — отправляется JSON POST.
- Есть honeypot-поле, клиентская валидация, состояния отправки.
- Для продакшена добавьте серверную валидацию и rate limiting на стороне endpoint.

## Доступность и UX
- Skip-link, семантика, aria-атрибуты, focus-visible.
- Мобильное меню с focus trap, закрытием по Esc, возвратом фокуса.
- Диалог кейса с focus trap/возвратом фокуса.
- Аккордеон с `aria-expanded`/`aria-controls`.
- `prefers-reduced-motion`: анимации отключаются, контент виден сразу.
- Работает без JS на уровне контента (статика после сборки; для SPA-навигации JS нужен).

## Заметки по безопасности
- Секреты не хранятся в клиентском коде.
- Внешние ссылки — `rel="noopener noreferrer"`.
- Заголовки CSP/HSTS/Referrer-Policy/Permissions-Policy нужно настроить на уровне хостинга/платформы (для Vite static — через конфиг CDN/хостинга).
- `public/.well-known/security.txt` добавлен как плейсхолдер.
