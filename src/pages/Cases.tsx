import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { CtaBand } from '@/components/Footer';
import { cases } from '@/data/cases';
import { useLockBody } from '@/lib/hooks';
import { X, ArrowRight } from 'lucide-react';

function setParams(updates: Record<string, string | null>) {
  const url = new URL(window.location.href);
  for (const [k, v] of Object.entries(updates)) {
    if (!v || v === 'all') url.searchParams.delete(k);
    else url.searchParams.set(k, v);
  }
  window.history.replaceState({}, '', url.pathname + url.search + url.hash);
}

export function CasesPage() {
  const location = useLocation();
  const [industry, setIndustry] = useState('all');
  const [service, setService] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const industries = useMemo(() => ['all', ...Array.from(new Set(cases.map((c) => c.industry)))], []);
  const serviceOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of cases) map.set(c.serviceId, c.service);
    return [{ id: 'all', label: 'Все услуги' }, ...Array.from(map.entries()).map(([id, label]) => ({ id, label }))];
  }, []);

  useEffect(() => {
    const sp = new URLSearchParams(location.search);
    setIndustry(sp.get('industry') || 'all');
    setService(sp.get('service') || 'all');
    const hash = location.hash.replace('#', '');
    if (hash && cases.some((c) => c.id === hash)) setOpenId(hash);
  }, [location.search, location.hash]);

  const filtered = cases.filter((c) => (industry === 'all' || c.industry === industry) && (service === 'all' || c.serviceId === service));
  const activeCase = cases.find((c) => c.id === openId) || null;

  const openCase = (id: string) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpenId(id);
    const url = new URL(window.location.href);
    url.hash = id;
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  };
  const closeCase = () => {
    setOpenId(null);
    const url = new URL(window.location.href);
    url.hash = '';
    window.history.replaceState({}, '', url.pathname + url.search);
    lastFocus.current?.focus();
  };

  useLockBody(!!activeCase);

  useEffect(() => {
    if (!activeCase) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); closeCase(); return; }
      if (e.key !== 'Tab') return;
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!nodes || nodes.length === 0) return;
      const list = Array.from(nodes).filter((n) => !n.hasAttribute('disabled'));
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeCase]);

  const onIndustry = (v: string) => { setIndustry(v); setParams({ industry: v }); };
  const onService = (v: string) => { setService(v); setParams({ service: v }); };

  return (
    <>
      <Seo
        title="Кейсы"
        description="Обезличенные кейсы «Гипербезопасности»: пентест, аудит, защита и обучение. Задача, действия и результат — без громких слов."
        path="/cases"
      />

      <section className="page-hero grain">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Кейсы' }]} />
          <div className="page-hero-grid">
            <div>
              <p className="section-label"><span>01</span><span aria-hidden="true">/</span><span>Кейсы</span></p>
              <h1>Результат важнее <span className="signal">громких слов.</span></h1>
            </div>
            <p className="muted" style={{ maxWidth: 480, lineHeight: 1.8 }}>
              Здесь — обезличенные примеры задач, которые мы решаем: от пентеста и аудита до мониторинга и обучения.
              Реальные проекты публикуем только с согласия клиента.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="cases-title">
        <div className="container">
          <div className="cases-toolbar">
            <div className="cases-filters">
              <label className="filter-field">
                <span className="filter-label mono">Отрасль</span>
                <select className="filter-select" value={industry} onChange={(e) => onIndustry(e.target.value)}>
                  <option value="all">Все отрасли</option>
                  {industries.filter((i) => i !== 'all').map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </label>
              <label className="filter-field">
                <span className="filter-label mono">Услуга</span>
                <select className="filter-select" value={service} onChange={(e) => onService(e.target.value)}>
                  {serviceOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
            </div>
            <p className="mono filter-status" aria-live="polite">Показано {filtered.length} из {cases.length}</p>
          </div>

          <h2 id="cases-title" className="sr-only">Список кейсов</h2>
          <div className="cases-grid">
            {filtered.map((c, i) => (
              <Reveal key={c.id} delay={Math.min(i * 40, 180)}>
                <article className={`case-card ${i === 0 || i === 3 ? 'case-card-wide' : ''}`} id={`card-${c.id}`}>
                  <div className="case-card-top">
                    <div className="case-card-meta">
                      <span className="tag">{c.industry}</span>
                      <span className="tag">{c.service}</span>
                    </div>
                    {c.demo && <span className="case-demo mono">демо</span>}
                  </div>
                  <p className="case-card-duration mono">{c.duration}</p>
                  <h3 className="case-card-title">
                    <button className="case-card-open" onClick={() => openCase(c.id)} aria-haspopup="dialog" aria-controls="case-dialog">
                      {c.title}
                    </button>
                  </h3>
                  <p className="muted case-card-summary">{c.summary}</p>
                  <div className="case-card-metrics">
                    {c.metrics.slice(0, 2).map((m) => <span key={m} className="case-metric">{m}</span>)}
                  </div>
                  <div className="case-card-bottom">
                    <span className="mono case-card-more">Смотреть кейс</span>
                    <ArrowRight size={18} aria-hidden="true" className="case-card-arrow" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="muted" style={{ padding: '32px 0' }}>По выбранным фильтрам кейсов нет. Попробуйте сбросить фильтр.</p>
          )}
          <p className="muted" style={{ marginTop: 24, fontSize: 14 }}>
            * Кейсы обезличены и помечены как демо. Цифры и детали обобщены; реальные названия компаний не указываются.
          </p>
        </div>
      </section>

      <section className="section section-dark grain" aria-labelledby="measure-title">
        <div className="container measure-layout">
          <div>
            <SectionLabel index="02" label="Как мы измеряем результат" />
            <h2 id="measure-title">Не «стало безопаснее», а что именно изменилось.</h2>
          </div>
          <div className="measure-list">
            {[
              { t: 'Подтверждённые находки', d: 'Считаем только воспроизводимые проблемы, а не шум сканера.' },
              { t: 'Снижение риска', d: 'Фиксируем, какие критичные пути атаки закрыты после исправлений.' },
              { t: 'Скорость реакции', d: 'Для мониторинга и IR смотрим, как быстро команда обнаруживает и обрабатывает инцидент.' },
              { t: 'Повторная проверка', d: 'Ретест подтверждает, что исправление работает.' },
            ].map((m, i) => (
              <div className="measure-item" key={m.t}>
                <span className="mono measure-num">0{i + 1}</span>
                <div>
                  <h3 className="measure-title">{m.t}</h3>
                  <p className="muted" style={{ marginTop: 8, lineHeight: 1.75 }}>{m.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand index="03" title="Обсудить похожую задачу" text="Расскажите о вашей системе и контексте — предложим формат проверки и следующие шаги." buttonLabel="Обсудить проект" to={activeCase ? `/contacts?service=${encodeURIComponent(activeCase.serviceId)}` : '/contacts'} />

      {activeCase && (
        <div className="dialog-overlay" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) closeCase(); }}>
          <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="case-dialog-title" id="case-dialog" ref={dialogRef}>
            <div className="dialog-header">
              <div className="dialog-meta">
                <span className="tag">{activeCase.industry}</span>
                <span className="tag">{activeCase.service}</span>
                {activeCase.demo && <span className="case-demo mono">демо</span>}
              </div>
              <button ref={closeRef} type="button" className="dialog-close" onClick={closeCase} aria-label="Закрыть кейс">
                <X size={20} />
              </button>
            </div>
            <div className="dialog-body">
              <p className="mono dialog-duration">{activeCase.duration}</p>
              <h2 id="case-dialog-title" className="dialog-title">{activeCase.title}</h2>
              <div className="dialog-grid">
                <div className="dialog-block"><p className="dialog-label mono">Контекст</p><p>{activeCase.context}</p></div>
                <div className="dialog-block"><p className="dialog-label mono">Задача</p><p>{activeCase.task}</p></div>
                <div className="dialog-block"><p className="dialog-label mono">Что сделали</p>
                  <ul className="dialog-list">{activeCase.actions.map((a) => <li key={a}><span className="list-dash" aria-hidden="true" />{a}</li>)}</ul>
                </div>
                <div className="dialog-block"><p className="dialog-label mono">Результат</p>
                  <ul className="dialog-list">{activeCase.result.map((r) => <li key={r}><span className="list-dash" aria-hidden="true" />{r}</li>)}</ul>
                </div>
              </div>
              <div className="dialog-metrics">
                {activeCase.metrics.map((m) => <span key={m} className="case-metric">{m}</span>)}
              </div>
              <div className="dialog-footer">
                <div className="dialog-methods">
                  <span className="dialog-label mono">Методологии</span>
                  <div className="dialog-tags">{activeCase.methodologies.map((m) => <span className="tag" key={m}>{m}</span>)}</div>
                </div>
                <Button to={`/contacts?service=${encodeURIComponent(activeCase.serviceId)}`} variant="primary" arrow onClick={closeCase}>
                  Обсудить похожую задачу
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{styles}</style>
    </>
  );
}

const styles = `
  .cases-toolbar { display:flex; flex-wrap:wrap; gap:20px 24px; align-items:flex-end; justify-content:space-between; margin-bottom:28px; padding-bottom:20px; border-bottom:1px solid var(--line-light); }
  .cases-filters { display:flex; flex-wrap:wrap; gap:16px 20px; }
  .filter-field { display:flex; flex-direction:column; gap:8px; min-width:220px; }
  .filter-label { font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:var(--muted-light); }
  .filter-select { min-height:48px; padding:12px 42px 12px 14px; border:1px solid rgba(20,24,28,0.22); border-radius:8px; background-color:#fbfaf7; color:var(--ink); font-size:15px; appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2314181C' stroke-width='1.8'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 14px center; }
  .filter-select:focus { outline:none; border-color:var(--ink); box-shadow:0 0 0 3px rgba(255,79,46,0.12); }
  .filter-status { font-size:11px; letter-spacing:0.06em; color:var(--muted-light); text-transform:uppercase; padding-bottom:14px; }
  .cases-grid { display:grid; gap:20px; grid-template-columns:1fr; }
  .cases-grid > .reveal { min-width:0; display:flex; }
  .cases-grid > .reveal > .case-card { flex:1; width:100%; }
  @media (min-width:900px) {
    .cases-grid { grid-template-columns: repeat(12, minmax(0,1fr)); }
    .cases-grid > .reveal { grid-column: span 6; }
    .cases-grid > :nth-child(6n+1) { grid-column: span 7; }
    .cases-grid > :nth-child(6n+2) { grid-column: span 5; }
    .cases-grid > :nth-child(6n+3) { grid-column: span 5; }
    .cases-grid > :nth-child(6n+4) { grid-column: span 7; }
    .cases-grid > :nth-child(6n+5) { grid-column: span 6; }
    .cases-grid > :nth-child(6n+6) { grid-column: span 6; }
  }
  .case-card { border:1px solid var(--line-light); background:#f7f4ee; padding:28px; display:flex; flex-direction:column; position:relative; transition:transform var(--t-ui) var(--ease), border-color var(--t-ui) var(--ease); }
  .case-card:hover { transform:translateY(-2px); border-color:rgba(20,24,28,0.28); }
  .case-card-top { display:flex; justify-content:space-between; gap:16px; align-items:flex-start; margin-bottom:20px; flex-wrap:wrap; }
  .case-card-meta { display:flex; gap:8px; flex-wrap:wrap; }
  .case-demo { font-size:10px; letter-spacing:0.1em; text-transform:uppercase; color:#8a6a5a; background:rgba(255,79,46,0.08); padding:6px 8px; border-radius:4px; }
  .case-card-duration { font-size:11px; color:var(--muted-light); letter-spacing:0.08em; text-transform:uppercase; margin-bottom:14px; }
  .case-card-title { font-size:clamp(1.35rem,2.5vw,2rem); line-height:1.15; max-width:720px; }
  .case-card-open { text-align:left; color:inherit; font:inherit; letter-spacing:inherit; cursor:pointer; }
  .case-card-open::after { content:''; position:absolute; inset:0; }
  .case-card-open:focus-visible { outline:2px solid var(--signal); outline-offset:4px; }
  .case-card-summary { margin-top:16px; line-height:1.75; max-width:640px; }
  .case-card-metrics { display:flex; flex-wrap:wrap; gap:10px 20px; margin-top:24px; }
  .case-metric { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:12px; color:var(--ink); padding-left:14px; position:relative; line-height:1.7; }
  .case-metric::before { content:''; position:absolute; left:0; top:0.65em; width:6px; height:1px; background:var(--signal); }
  .case-card-bottom { margin-top:auto; padding-top:28px; display:flex; justify-content:space-between; align-items:center; gap:16px; }
  .case-card-more { font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--muted-light); }
  .case-card-arrow { color:var(--muted-light); transition:transform var(--t-fast) var(--ease), color var(--t-fast) var(--ease); }
  .case-card:hover .case-card-arrow { transform:translateX(6px); color:var(--signal); }

  .measure-layout { display:grid; gap:40px; }
  .measure-list { display:grid; gap:0; }
  .measure-item { display:grid; grid-template-columns:44px minmax(0,1fr); gap:16px; padding:22px 0; border-top:1px solid rgba(242,239,232,0.12); }
  .measure-item:last-child { border-bottom:1px solid rgba(242,239,232,0.12); }
  .measure-num { color:var(--signal); font-size:12px; padding-top:5px; }
  .measure-title { color:var(--bone); font-size:1.1rem; }
  @media (min-width:980px) { .measure-layout { grid-template-columns:minmax(0,0.7fr) minmax(0,1.3fr); gap:64px; align-items:start; } }

  .dialog-overlay { position:fixed; inset:0; background:rgba(11,14,17,0.72); z-index:800; display:flex; align-items:flex-end; justify-content:center; padding:16px; overflow-y:auto; }
  .dialog { width:min(1040px,100%); margin:auto; background:var(--bone); color:var(--ink); border-radius:10px; border:1px solid rgba(20,24,28,0.14); box-shadow:0 24px 80px rgba(0,0,0,0.28); animation:dialogIn 260ms var(--ease) both; }
  @keyframes dialogIn { from { opacity:0; transform:translateY(12px) scale(0.985); } to { opacity:1; transform:none; } }
  .dialog-header { display:flex; justify-content:space-between; gap:20px; align-items:flex-start; padding:24px 28px; border-bottom:1px solid var(--line-light); }
  .dialog-meta { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
  .dialog-close { width:48px; height:48px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--line-light); border-radius:8px; margin:-4px -4px 0 0; flex-shrink:0; color:var(--ink); }
  .dialog-close:hover { border-color:rgba(20,24,28,0.4); }
  .dialog-body { padding:28px; }
  .dialog-duration { font-size:11px; color:var(--muted-light); letter-spacing:0.08em; text-transform:uppercase; margin-bottom:14px; }
  .dialog-title { font-size:clamp(1.8rem,4vw,3.2rem); line-height:1.08; max-width:900px; margin-bottom:28px; }
  .dialog-grid { display:grid; gap:24px; }
  .dialog-block p { line-height:1.75; }
  .dialog-label { font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:var(--muted-light); margin-bottom:12px; display:block; }
  .dialog-list { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:10px; }
  .dialog-list li { display:flex; gap:12px; line-height:1.7; }
  .list-dash { width:14px; height:1px; background:var(--signal); flex-shrink:0; margin-top:0.75em; }
  .dialog-metrics { margin-top:28px; padding-top:24px; border-top:1px solid var(--line-light); display:flex; flex-wrap:wrap; gap:12px 24px; }
  .dialog-footer { margin-top:28px; padding-top:24px; border-top:1px solid var(--line-light); display:flex; flex-wrap:wrap; gap:24px; justify-content:space-between; align-items:flex-end; }
  .dialog-tags { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
  @media (min-width:900px) { .dialog-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:32px 40px; } .dialog-overlay { align-items:center; padding:24px; } }
  @media (max-width:640px) { .dialog-header, .dialog-body { padding:20px; } .filter-field { min-width:100%; } }
`;
