import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { CtaBand } from '@/components/Footer';
import { services, serviceCategories } from '@/data/services';
import type { ServiceCategory } from '@/data/services';
import { getQueryParam, setQueryParams, scrollToHash } from '@/lib/utils';

export function ServicesPage() {
  const location = useLocation();
  const [filter, setFilter] = useState<'all' | ServiceCategory>(() => {
    const p = getQueryParam('category');
    return (p as ServiceCategory) || 'all';
  });
  const [headerHidden, setHeaderHidden] = useState(false);

  useEffect(() => {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const sync = () => setHeaderHidden(header.classList.contains('is-hidden'));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(header, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const p = new URLSearchParams(location.search).get('category') as ServiceCategory | null;
    setFilter(p || 'all');
  }, [location.search]);

  useEffect(() => {
    if (location.hash) {
      // open via hash: if hash matches a service, ensure filter allows it
      const id = location.hash.replace('#', '');
      const svc = services.find((s) => s.id === id);
      if (svc && filter !== 'all' && filter !== svc.category) {
        setFilter('all');
        setQueryParams({ category: null });
      }
      setTimeout(() => scrollToHash(location.hash), 60);
    }
  }, [location.hash]); // eslint-disable-line react-hooks/exhaustive-deps

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: services.length };
    for (const s of services) c[s.category] = (c[s.category] || 0) + 1;
    return c;
  }, []);

  const filtered = services.filter((s) => filter === 'all' || s.category === filter);

  const onFilter = (id: 'all' | ServiceCategory) => {
    setFilter(id);
    setQueryParams({ category: id === 'all' ? null : id });
  };

  return (
    <>
      <Seo
        title="Услуги"
        description="Пентест, аудит ИБ, подготовка к комплаенсу, мониторинг и обучение. Услуги «Гипербезопасности» для B2B-компаний — под задачи бизнеса."
        path="/services"
      />

      <section className="page-hero grain">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Услуги' }]} />
          <div className="page-hero-grid">
            <div>
              <p className="section-label"><span>01</span><span aria-hidden="true">/</span><span>Услуги</span></p>
              <h1>Пентест, аудит и защита — <span className="signal">под задачи бизнеса.</span></h1>
            </div>
            <p className="muted" style={{ maxWidth: 480, lineHeight: 1.8 }}>
              Помогаем понять, где компания уязвима, какие риски критичны и что исправить в первую очередь.
              Без шума, без отчётов ради галочки.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="services-list-title">
        <div className="container">
          <div className="services-filter-bar" role="region" aria-label="Фильтр услуг" style={{ top: headerHidden ? 12 : 76 }}>
            <div className="services-filter-tabs" role="tablist" aria-label="Категория услуг">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={filter === cat.id}
                  aria-controls="services-list"
                  className={`filter-tab ${filter === cat.id ? 'is-active' : ''}`}
                  onClick={() => onFilter(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="filter-count mono">{counts[cat.id] || 0}</span>
                </button>
              ))}
            </div>
            <p className="filter-status mono" aria-live="polite">
              Показано {filtered.length} из {services.length}
            </p>
          </div>

          <div id="services-list" className="services-list" aria-label="Список услуг">
            <h2 id="services-list-title" className="sr-only">Список услуг</h2>
            {filtered.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i * 40, 200)}>
                <article className="service-card" id={s.id}>
                  <div className="service-card-head">
                    <div className="service-card-meta">
                      <span className="mono service-card-index">{String(i + 1).padStart(2, '0')}</span>
                      <span className="tag">{s.categoryLabel}</span>
                    </div>
                    <h3 className="service-card-title">{s.title}</h3>
                    <p className="muted service-card-short">{s.short}</p>
                  </div>
                  <div className="service-card-body">
                    <div className="service-card-block">
                      <p className="service-card-label mono">Когда нужно</p>
                      <p className="service-card-text">{s.when}</p>
                    </div>
                    <div className="service-card-block">
                      <p className="service-card-label mono">Что входит</p>
                      <ul className="service-card-list">
                        {s.includes.map((item) => (
                          <li key={item}><span className="list-dash" aria-hidden="true" />{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="service-card-block">
                      <p className="service-card-label mono">Результат</p>
                      <p className="service-card-text">{s.outcome}</p>
                    </div>
                    <div className="service-card-action">
                      <Button
                        to={`/contacts?service=${encodeURIComponent(s.id)}`}
                        variant="outline-dark"
                        arrow
                      >
                        Обсудить
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" style={{ paddingTop: 0 }} aria-labelledby="compare-title">
        <div className="container">
          <SectionLabel index="02" label="Как выбрать" />
          <div className="section-head-row">
            <h2 id="compare-title">Пентест, аудит или мониторинг?</h2>
            <p className="muted section-head-lead">Разные форматы решают разные задачи. Часто они работают лучше вместе.</p>
          </div>
          <div className="compare-wrap" tabIndex={0} role="region" aria-label="Сравнительная таблица, можно прокручивать по горизонтали">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Формат</th>
                  <th>Какой вопрос решает</th>
                  <th>Что на выходе</th>
                  <th>Как часто нужно</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="compare-name">Пентест</td>
                  <td>Как злоумышленник может реально атаковать нас прямо сейчас?</td>
                  <td>Подтверждённые уязвимости, PoC, приоритеты исправления, ретест.</td>
                  <td>Перед запуском, после крупных изменений, регулярно для критичных систем.</td>
                </tr>
                <tr>
                  <td className="compare-name">Аудит</td>
                  <td>Где у нас системные пробелы в защите и процессах?</td>
                  <td>Gap-анализ, оценка рисков, дорожная карта и требования к доказательствам.</td>
                  <td>Перед проверкой, при росте компании, при изменении требований.</td>
                </tr>
                <tr>
                  <td className="compare-name">Мониторинг</td>
                  <td>Как замечать атаки и управлять уязвимостями постоянно?</td>
                  <td>Видимость событий, алерты, плейбуки реагирования, контроль исправлений.</td>
                  <td>Постоянно, как базовый слой защиты.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-dark grain" aria-labelledby="deliverables-title">
        <div className="container deliverables-layout">
          <div>
            <SectionLabel index="03" label="Что вы получаете" />
            <h2 id="deliverables-title">Отчёт, который ведёт к исправлению.</h2>
            <p className="muted" style={{ marginTop: 24, maxWidth: 480, lineHeight: 1.8 }}>
              Мы не оставляем вас с PDF на 80 страниц. Результат должен быть понятен руководителю и полезен инженеру.
            </p>
          </div>
          <div className="deliverables-list">
            {[
              { title: 'Резюме для руководителя', text: 'Коротко: где главные риски, что это значит для бизнеса и что делать первым.' },
              { title: 'Риск-матрица и приоритеты', text: 'Не все находки одинаково важны. Мы показываем, что требует внимания сейчас, а что может подождать.' },
              { title: 'Подтверждённые находки с PoC', text: 'Каждая критичная проблема подтверждена и описана так, чтобы её можно было воспроизвести и исправить.' },
              { title: 'План исправлений', text: 'Конкретные рекомендации, порядок действий и ожидаемый эффект.' },
              { title: 'Безопасная передача материалов', text: 'Договорённый канал обмена, минимальный объём данных, аккуратное хранение артефактов.' },
              { title: 'Ретест', text: 'После исправлений проверяем, что уязвимость закрыта и не появилась рядом новая.' },
            ].map((d, i) => (
              <div className="deliverable" key={d.title}>
                <span className="mono deliverable-num">0{i + 1}</span>
                <div>
                  <h3 className="deliverable-title">{d.title}</h3>
                  <p className="muted" style={{ marginTop: 8, lineHeight: 1.75, fontSize: 15 }}>{d.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="formats-title">
        <div className="container">
          <SectionLabel index="04" label="Форматы работы" />
          <div className="section-head-row">
            <h2 id="formats-title">Подберём формат под задачу.</h2>
            <p className="muted section-head-lead">Стоимость рассчитывается после скоупа — без «пакетов» вслепую. Нам важно сначала понять контекст.</p>
          </div>
          <div className="formats-grid">
            {[
              { title: 'Разовый проект', text: 'Пентест, аудит или проверка конкретной системы перед релизом, сделкой, проверкой или подключением клиента.', note: 'Подходит, когда нужен понятный срез рисков.' },
              { title: 'Годовая подписка', text: 'Регулярные проверки, ретесты и сопровождение. Помогает держать безопасность под контролем по мере роста продукта.', note: 'Подходит, когда инфраструктура меняется.' },
              { title: 'Срочный аудит', text: 'Быстрый приоритетный срез критичных рисков, когда сроки горят или есть конкретный тревожный сигнал.', note: 'Объём и сроки согласуем сразу.' },
            ].map((f) => (
              <div className="format-card" key={f.title}>
                <h3>{f.title}</h3>
                <p className="muted" style={{ marginTop: 14, lineHeight: 1.75 }}>{f.text}</p>
                <p className="format-note mono">{f.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand index="05" title="Не уверены, какой формат нужен?" text="Опишите ситуацию — подскажем, с чего начать, и какой формат даст полезный результат." />

      <style>{styles}</style>
    </>
  );
}

const styles = `
  .services-filter-bar {
    position: sticky; top: 76px; z-index: 40;
    background: rgba(242,239,232,0.94); backdrop-filter: blur(10px);
    padding: 16px 0; margin: -16px 0 32px;
    border-bottom: 1px solid var(--line-light);
    display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: center; justify-content: space-between;
    transition: top 320ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .services-filter-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
  .filter-tab {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 12px 16px; border: 1px solid var(--line-light); border-radius: 6px;
    font-size: 14px; color: var(--muted-light); background: transparent;
    transition: all var(--t-fast) var(--ease); min-height: 44px;
  }
  .filter-tab:hover { color: var(--ink); border-color: rgba(20,24,28,0.3); }
  .filter-tab.is-active { background: var(--ink); color: var(--bone); border-color: var(--ink); }
  .filter-count { font-size: 10px; opacity: 0.7; }
  .filter-status { font-size: 11px; letter-spacing: 0.06em; color: var(--muted-light); text-transform: uppercase; }

  .services-list { display: flex; flex-direction: column; gap: 20px; }
  .service-card {
    border: 1px solid var(--line-light); background: #f7f4ee;
    display: grid; gap: 0;
    scroll-margin-top: 150px;
  }
  .service-card-head { padding: 28px; border-bottom: 1px solid var(--line-light); }
  .service-card-meta { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
  .service-card-index { font-size: 12px; color: var(--signal); letter-spacing: 0.08em; }
  .service-card-title { font-size: clamp(1.5rem, 3vw, 2.2rem); line-height: 1.12; max-width: 900px; }
  .service-card-short { margin-top: 16px; max-width: 820px; line-height: 1.75; }
  .service-card-body {
    display: grid; gap: 28px; padding: 28px;
  }
  .service-card-label { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted-light); margin-bottom: 12px; }
  .service-card-text { line-height: 1.75; color: var(--ink); font-size: 16px; }
  .service-card-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
  .service-card-list li { display: flex; gap: 12px; line-height: 1.7; font-size: 15px; color: var(--ink); }
  .list-dash { width: 14px; height: 1px; background: var(--signal); flex-shrink: 0; margin-top: 0.75em; }
  .service-card-action { display: flex; align-items: flex-start; }
  @media (min-width: 980px) {
    .service-card-body { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; align-items: start; }
    .service-card-action { justify-content: flex-end; }
  }

  .compare-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1px solid var(--line-light); background: #f7f4ee; }
  .compare-table { width: 100%; border-collapse: collapse; min-width: 760px; }
  .compare-table th, .compare-table td {
    padding: 20px 22px; text-align: left; vertical-align: top; line-height: 1.7; font-size: 15px;
    border-bottom: 1px solid var(--line-light);
  }
  .compare-table th {
    font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--muted-light); font-weight: 500; background: #efeae0;
  }
  .compare-table tr:last-child td { border-bottom: none; }
  .compare-name { font-weight: 600; color: var(--ink); white-space: nowrap; }
  .compare-table tbody tr:hover { background: #f2eee6; }

  .deliverables-layout { display: grid; gap: 40px; align-items: start; }
  .deliverables-list { display: grid; gap: 0; }
  .deliverable { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 16px; padding: 22px 0; border-top: 1px solid rgba(242,239,232,0.12); }
  .deliverable:last-child { border-bottom: 1px solid rgba(242,239,232,0.12); }
  .deliverable-num { font-size: 12px; color: var(--signal); letter-spacing: 0.08em; padding-top: 5px; }
  .deliverable-title { font-size: 1.1rem; color: var(--bone); font-weight: 600; letter-spacing: -0.01em; }
  @media (min-width: 980px) {
    .deliverables-layout { grid-template-columns: minmax(0, 0.65fr) minmax(0, 1.35fr); gap: 64px; }
  }

  .formats-grid { display: grid; gap: 20px; }
  .format-card { padding: 28px; border: 1px solid var(--line-light); background: #f7f4ee; }
  .format-note { margin-top: 24px; font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted-light); }
  @media (min-width: 900px) { .formats-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
`;
