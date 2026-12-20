import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Seo } from '@/components/Seo';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { Marquee } from '@/components/Marquee';
import { Accordion } from '@/components/Accordion';
import { PerimeterCanvas } from '@/components/PerimeterCanvas';
import { CtaBand } from '@/components/Footer';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { cases } from '@/data/cases';
import { faq } from '@/data/faq';
import { usePrefersReducedMotion, useInView } from '@/lib/hooks';
import { ArrowRight } from 'lucide-react';

const heroLines = ['Находим слабые места', 'раньше, чем их найдёт', 'злоумышленник.'];

const methodologyItems = ['OWASP', 'PTES', 'NIST', 'MITRE ATT&CK', 'ISO 27001', 'PCI DSS', 'ГОСТ Р 57580'];

const principles = [
  { title: 'Контекст бизнеса', text: 'Сначала разбираемся, какие системы и данные действительно критичны для компании. Это определяет глубину проверки и приоритеты.' },
  { title: 'Только подтверждённые находки', text: 'Не сдаём шум из сканера. В отчёт попадает то, что воспроизведено и имеет понятный риск.' },
  { title: 'Сопровождение до исправления', text: 'Помогаем команде разобраться в отчёте, приоритизировать фиксы и проводим ретест после исправлений.' },
];

const processSteps = [
  { n: '01', title: 'Скоуп и NDA', text: 'Уточняем цели, границы, ограничения и окна тестирования.', result: 'Понятный план работ и правила взаимодействия.' },
  { n: '02', title: 'Разведка', text: 'Собираем карту активов, точек входа и потенциальных сценариев атаки.', result: 'Актуальная поверхность атаки.' },
  { n: '03', title: 'Тестирование', text: 'Проверяем гипотезы вручную и инструментально, подтверждаем находки.', result: 'Воспроизводимые доказательства риска.' },
  { n: '04', title: 'Отчёт и брифинг', text: 'Объясняем последствия для бизнеса и даём инженерные шаги исправления.', result: 'Отчёт для руководства и команды.' },
  { n: '05', title: 'Исправление и ретест', text: 'Помогаем с приоритетами и проверяем, что уязвимость действительно закрыта.', result: 'Подтверждённое снижение риска.' },
];

const advantages = [
  { title: 'Взгляд атакующего, приоритеты бизнеса', text: 'Показываем не только техническую уязвимость, но и то, к чему она ведёт: утечке данных, простою, финансовым потерям.' },
  { title: 'Отчёт, который можно использовать', text: 'Резюме для руководителя, детали для инженера, понятные шаги и приоритеты. Без воды и копипаста из сканера.' },
  { title: 'Конфиденциальность по умолчанию', text: 'NDA, минимально необходимый доступ, согласованные каналы обмена и аккуратная работа с данными.' },
  { title: 'Работаем до результата', text: 'Не исчезаем после PDF. Отвечаем на вопросы по отчёту, помогаем с исправлениями и делаем ретест.' },
];

function Hero() {
  const reduced = usePrefersReducedMotion();
  return (
    <section className="hero section-dark grain" aria-label="Вступление">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker mono">
            <span className="hero-kicker-line" aria-hidden="true" />
            <span>Практическая кибербезопасность</span>
          </p>
          <h1 className="hero-title">
            {heroLines.map((line, i) => (
              <span className="hero-line" key={i} style={reduced ? undefined : { animationDelay: `${120 + i * 90}ms` }}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-lead">
            Проводим пентесты, аудит и выстраиваем защиту, которая выдерживает проверку реальной атакой.
            Без страшилок и отчётов ради галочки.
          </p>
          <div className="hero-actions">
            <Button to="/contacts" variant="primary" arrow>Обсудить проект</Button>
            <Button to="/services" variant="outline-light" arrow>Смотреть услуги</Button>
          </div>
          <ul className="hero-facts" aria-label="Ключевые факты">
            <li><span className="fact-dot" aria-hidden="true" />NDA по умолчанию</li>
            <li><span className="fact-dot" aria-hidden="true" />Отчёт, понятный бизнесу и инженерам</li>
            <li><span className="fact-dot" aria-hidden="true" />Ретест после исправлений</li>
          </ul>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-frame">
            <div className="hero-visual-top mono">
              <span>СХЕМА СРЕДЫ</span>
              <span className="signal">● АКТИВНО</span>
            </div>
            <PerimeterCanvas className="hero-canvas" />
          </div>
        </div>
      </div>
      <div className="hero-bottom container">
        <span className="mono hero-bottom-label">01 / ОБЗОР</span>
        <span className="hero-bottom-line" aria-hidden="true" />
        <span className="mono hero-bottom-label">SCROLL</span>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="section section-light" aria-labelledby="manifesto-title">
      <div className="container">
        <div className="manifesto-grid">
          <div>
            <SectionLabel index="01" label="Подход" />
            <h2 id="manifesto-title" className="manifesto-title">
              Отчёт ради галочки <span className="signal">не снижает риск.</span>
            </h2>
          </div>
          <div className="manifesto-principles">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="principle">
                  <div className="principle-head">
                    <span className="principle-num mono">0{i + 1}</span>
                    <h3>{p.title}</h3>
                  </div>
                  <p className="muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceIndex() {
  const [active, setActive] = useState<string | null>(services[0].id);
  const categories = [
    { id: 'external-pentest', label: 'Пентест', desc: 'Проверяем системы глазами атакующего: внешний периметр, приложения, API, внутренняя сеть, облако.' },
    { id: 'compliance-audit', label: 'Аудит и комплаенс', desc: 'Оцениваем защищённость и готовим к требованиям PCI DSS, ISO 27001, ГОСТ Р 57580, ФСТЭК и 152-ФЗ.' },
    { id: 'soc-monitoring', label: 'Защита и мониторинг', desc: 'Выстраиваем видимость, реагирование на инциденты и управление уязвимостями.' },
    { id: 'training-phishing', label: 'Обучение', desc: 'Учимся распознавать атаки и правильно реагировать: сотрудники, IT- и ИБ-команды.' },
  ];
  return (
    <section className="section section-light" aria-labelledby="services-index-title" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head-row">
          <div>
            <SectionLabel index="02" label="Услуги" />
            <h2 id="services-index-title">Четыре направления.<br />Один понятный результат.</h2>
          </div>
          <p className="muted section-head-lead">От точечной проверки до выстроенной защиты. Подбираем формат под задачу, а не продаём «пакет».</p>
        </div>

        <div className="service-index">
          {categories.map((cat, i) => {
            const isActive = active === cat.id;
            const service = services.find((s) => s.id === cat.id)!;
            return (
              <div
                key={cat.id}
                className={`service-row ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(cat.id)}
              >
                <button
                  type="button"
                  className="service-row-trigger"
                  aria-expanded={isActive}
                  aria-controls={`service-row-panel-${cat.id}`}
                  onClick={() => setActive(isActive ? null : cat.id)}
                  onFocus={() => setActive(cat.id)}
                >
                  <span className="service-row-num mono">0{i + 1}</span>
                  <span className="service-row-title">{cat.label}</span>
                  <span className="service-row-arrow" aria-hidden="true"><ArrowRight size={22} /></span>
                </button>
                <div
                  id={`service-row-panel-${cat.id}`}
                  className="service-row-panel"
                  style={{ gridTemplateRows: isActive ? '1fr' : '0fr' }}
                >
                  <div className="service-row-panel-inner">
                    <div className="service-row-body">
                      <p className="muted">{cat.desc}</p>
                      <Link className="service-row-link" to={`/services#${cat.id}`}>
                        <span>Подробнее об услуге</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="service-row-diagram" aria-hidden="true">
                      <MiniDiagram kind={service.diagram} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MiniDiagram({ kind }: { kind: string }) {
  // Small inline SVG diagrams per service type
  const common = { stroke: 'currentColor', strokeWidth: 1.2, fill: 'none' };
  return (
    <svg viewBox="0 0 160 100" width="160" height="100" className="mini-diagram">
      <rect x="0.5" y="0.5" width="159" height="99" rx="6" fill="none" stroke="rgba(20,24,28,0.14)" />
      {kind === 'perimeter' && (
        <g>
          <circle cx="35" cy="50" r="8" {...common} />
          <circle cx="80" cy="32" r="6" {...common} />
          <circle cx="80" cy="68" r="6" {...common} />
          <circle cx="125" cy="50" r="8" {...common} />
          <path d="M43 47 L74 34 M43 53 L74 66 M86 34 L117 47 M86 66 L117 53 M86 32 L86 68" {...common} />
          <circle cx="80" cy="32" r="2" fill="#FF4F2E" />
        </g>
      )}
      {kind === 'app' && (
        <g>
          <rect x="20" y="25" width="45" height="50" rx="4" {...common} />
          <rect x="95" y="25" width="45" height="50" rx="4" {...common} />
          <path d="M65 40 H95 M95 50 H65 M65 60 H95" {...common} />
          <path d="M76 36 L80 40 L76 44 M84 56 L80 60 L84 64" stroke="#FF4F2E" strokeWidth="1.2" fill="none" />
        </g>
      )}
      {kind === 'ad' && (
        <g>
          <circle cx="80" cy="28" r="7" {...common} />
          <circle cx="45" cy="72" r="6" {...common} />
          <circle cx="80" cy="72" r="6" {...common} />
          <circle cx="115" cy="72" r="6" {...common} />
          <path d="M75 34 L50 66 M80 35 V66 M85 34 L110 66" {...common} />
          <circle cx="80" cy="28" r="2.5" fill="#FF4F2E" />
        </g>
      )}
      {kind === 'cloud' && (
        <g>
          <path d="M45 62 C30 62 28 45 42 42 C42 30 60 28 68 38 C78 28 98 32 96 46 C108 46 108 62 96 62 Z" {...common} />
          <rect x="108" y="38" width="30" height="24" rx="3" {...common} />
          <path d="M96 50 H108" {...common} />
          <circle cx="123" cy="50" r="2" fill="#FF4F2E" />
        </g>
      )}
      {kind === 'compliance' && (
        <g>
          <rect x="30" y="20" width="100" height="60" rx="4" {...common} />
          <path d="M45 38 H115 M45 50 H95 M45 62 H80" {...common} />
          <path d="M112 56 L116 60 L124 50" stroke="#FF4F2E" strokeWidth="1.4" fill="none" />
        </g>
      )}
      {kind === 'code' && (
        <g>
          <path d="M55 35 L40 50 L55 65 M105 35 L120 50 L105 65 M88 30 L72 70" {...common} />
          <circle cx="120" cy="50" r="2.5" fill="#FF4F2E" />
        </g>
      )}
      {kind === 'soc' && (
        <g>
          <circle cx="80" cy="50" r="22" {...common} />
          <circle cx="80" cy="50" r="10" {...common} />
          <circle cx="80" cy="50" r="2.5" fill="#FF4F2E" />
          <path d="M80 28 V18 M80 72 V82 M58 50 H48 M102 50 H112" {...common} />
          <path d="M95 35 L104 26" stroke="#FF4F2E" strokeWidth="1.2" />
        </g>
      )}
      {kind === 'training' && (
        <g>
          <circle cx="60" cy="40" r="8" {...common} />
          <path d="M46 72 C46 60 74 60 74 72" {...common} />
          <rect x="90" y="34" width="40" height="28" rx="3" {...common} />
          <path d="M97 44 H123 M97 52 H114" {...common} />
          <circle cx="126" cy="58" r="2" fill="#FF4F2E" />
        </g>
      )}
      {!['perimeter','app','ad','cloud','compliance','code','soc','training'].includes(kind) && (
        <circle cx="80" cy="50" r="18" {...common} />
      )}
    </svg>
  );
}

function Process() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section className="section section-dark grain" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head-row">
          <div>
            <SectionLabel index="03" label="Процесс" />
            <h2 id="process-title">От скоупа до ретеста.<br />Без сюрпризов.</h2>
          </div>
          <p className="muted section-head-lead">Понятные этапы, согласованные границы и результат на каждом шаге — чтобы вы понимали, что происходит.</p>
        </div>

        <div className="process-wrap" ref={ref}>
          <div className="process-line" aria-hidden="true">
            <span className={`process-line-fill ${inView ? 'is-drawn' : ''}`} />
          </div>
          <ol className="process-grid">
            {processSteps.map((step, i) => (
              <li className={`process-step ${inView ? 'is-visible' : ''}`} style={{ transitionDelay: `${i * 100}ms` }} key={step.n}>
                <div className="process-marker" aria-hidden="true">
                  <span className="process-marker-dot" />
                </div>
                <span className="process-num mono">{step.n}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-text muted">{step.text}</p>
                <p className="process-result"><span className="mono process-result-label">Результат:</span> {step.result}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Advantages() {
  return (
    <section className="section section-light" aria-labelledby="advantages-title">
      <div className="container">
        <div className="advantages-layout">
          <div className="advantages-sticky">
            <SectionLabel index="04" label="Почему мы" />
            <h2 id="advantages-title">Спокойная уверенность вместо шума.</h2>
            <p className="muted" style={{ marginTop: 24, maxWidth: 440, lineHeight: 1.8 }}>
              Нам важно не «продать пентест», а дать вам ясную картину рисков и понятный путь к исправлению.
            </p>
          </div>
          <div className="advantages-list">
            {advantages.map((a, i) => (
              <Reveal key={a.title} delay={i * 60}>
                <div className="adv-item">
                  <span className="adv-num mono">0{i + 1}</span>
                  <div>
                    <h3>{a.title}</h3>
                    <p className="muted" style={{ marginTop: 12, lineHeight: 1.75 }}>{a.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {site.metrics.enabled && site.metrics.items.length > 0 && (
          <div className="metrics-strip">
            {site.metrics.items.map((m, i) => (
              <MetricItem key={i} metric={m} />
            ))}
          </div>
        )}
        {!site.metrics.enabled && (
          <div className="proof-strip">
            <div className="proof-item">
              <span className="proof-icon" aria-hidden="true">◎</span>
              <div>
                <p className="proof-title">Подтверждённые находки</p>
                <p className="muted">В отчёте — только воспроизводимые уязвимости с доказательством и оценкой риска.</p>
              </div>
            </div>
            <div className="proof-item">
              <span className="proof-icon" aria-hidden="true">↻</span>
              <div>
                <p className="proof-title">Ретест после исправлений</p>
                <p className="muted">Проверяем, что проблема закрыта, а не просто отмечена в тикете.</p>
              </div>
            </div>
            <div className="proof-item">
              <span className="proof-icon" aria-hidden="true">◌</span>
              <div>
                <p className="proof-title">Конфиденциальность по умолчанию</p>
                <p className="muted">NDA, минимальные привилегии и согласованный канал обмена материалами.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function MetricItem({ metric }: { metric: { value: number; suffix?: string; label: string } }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) { setVal(metric.value); return; }
    let raf = 0;
    const start = performance.now();
    const dur = 1200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * metric.value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, metric.value]);
  return (
    <div className="metric" ref={ref}>
      <p className="metric-value">
        <span>{val}</span><span className="signal">{metric.suffix || ''}</span>
      </p>
      <p className="metric-label muted">{metric.label}</p>
    </div>
  );
}

function CasesPreview() {
  const preview = cases.slice(0, 2);
  return (
    <section className="section section-light" aria-labelledby="cases-preview-title" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head-row">
          <div>
            <SectionLabel index="05" label="Кейсы" />
            <h2 id="cases-preview-title">Результат важнее громких слов.</h2>
          </div>
          <Link className="section-head-link link-underline" to="/cases">
            Все кейсы <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: 'middle', marginLeft: 8 }} />
          </Link>
        </div>
        <div className="cases-preview-grid">
          {preview.map((c) => (
            <Reveal key={c.id}>
              <article className="case-preview">
                <div className="case-preview-top">
                  <div className="case-preview-meta">
                    <span className="tag">{c.industry}</span>
                    <span className="tag">{c.service}</span>
                  </div>
                  <span className="case-demo mono">демо</span>
                </div>
                <h3 className="case-preview-title">
                  <Link to={`/cases#${c.id}`} className="case-preview-link">{c.title}</Link>
                </h3>
                <p className="muted" style={{ marginTop: 16, lineHeight: 1.75 }}>{c.summary}</p>
                <div className="case-preview-metrics">
                  {c.metrics.slice(0, 2).map((m) => (
                    <span key={m} className="case-metric">{m}</span>
                  ))}
                </div>
                <div className="case-preview-footer mono">
                  <span>{c.duration}</span>
                  <span aria-hidden="true" className="case-preview-arrow">→</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 20, fontSize: 14 }}>
          * Кейсы обезличены и помечены как демо. Реальные проекты публикуются с согласия клиента.
        </p>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="section section-light" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
      <div className="container faq-layout">
        <div>
          <SectionLabel index="06" label="FAQ" />
          <h2 id="faq-title">Вопросы, которые обычно задают перед стартом.</h2>
          <p className="muted" style={{ marginTop: 24, maxWidth: 420, lineHeight: 1.8 }}>
            Если вашего вопроса нет — напишите, спокойно разберём задачу и предложим формат.
          </p>
        </div>
        <div>
          <Accordion items={faq.map((f, i) => ({ id: String(i), question: f.q, answer: f.a }))} />
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    areaServed: 'RU',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressCountry: 'RU',
    },
    serviceType: ['Пентест', 'Аудит информационной безопасности', 'Мониторинг безопасности', 'Обучение сотрудников'],
  };
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Seo
        title="Пентест, аудит и защита инфраструктуры"
        description="Гипербезопасность — практическая кибербезопасность для B2B: пентесты, аудит, мониторинг и обучение. Находим подтверждённые уязвимости и помогаем их устранить."
        path="/"
        jsonLd={[orgJsonLd, faqJsonLd]}
      />
      <Hero />

      <div className="methodology-strip section-light">
        <div className="container methodology-inner">
          <p className="mono methodology-label">
            Ориентируемся на методологии и учитываем требования
          </p>
        </div>
        <Marquee items={methodologyItems} />
      </div>

      <Manifesto />
      <ServiceIndex />
      <Process />
      <Advantages />
      <CasesPreview />
      <FaqSection />
      <CtaBand index="07" />

      <style>{pageStyles}</style>
    </>
  );
}

const pageStyles = `
  .hero {
    padding-top: calc(128px + env(safe-area-inset-top));
    padding-bottom: 28px;
    min-height: min(100svh, 920px);
    display: flex;
    flex-direction: column;
    overflow: clip;
  }
  .hero-grid {
    display: grid;
    gap: 40px;
    align-items: end;
    flex: 1;
  }
  .hero-copy { padding: 24px 0 20px; max-width: 760px; }
  .hero-kicker {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    font-size: 12px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #b7c1ca;
    margin-bottom: 28px;
  }
  .hero-kicker-line { width: 28px; height: 1px; background: var(--signal); flex-shrink: 0; }
  .hero-title { margin: 0; max-width: 1080px; }
  .hero-line { display: block; }
  @keyframes heroReveal {
    from { opacity: 0; transform: translateY(28px); clip-path: inset(0 0 100% 0); }
    to { opacity: 1; transform: translateY(0); clip-path: inset(0 0 0 0); }
  }
  .hero-line {
    animation: heroReveal 800ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .hero-lead {
    margin-top: 28px;
    max-width: 620px;
    font-size: clamp(1rem, 1.6vw, 1.22rem);
    line-height: 1.75;
    color: #c5ced6;
  }
  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 36px;
  }
  .hero-facts {
    margin-top: 36px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 28px;
    padding: 0;
    list-style: none;
  }
  .hero-facts li {
    display: inline-flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 14px;
    color: #b7c1ca;
    line-height: 1.6;
  }
  .fact-dot {
    width: 5px; height: 5px; margin-top: 8px; border-radius: 50%; background: var(--signal); flex-shrink: 0;
  }
  .hero-visual { min-width: 0; }
  .hero-visual-frame {
    border: 1px solid rgba(242,239,232,0.14);
    background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0));
    border-radius: 4px;
    overflow: hidden;
    min-height: 420px;
    display: flex;
    flex-direction: column;
  }
  .hero-visual-top {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 18px;
    border-bottom: 1px solid rgba(242,239,232,0.1);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: #9aa6b2;
  }
  .hero-canvas { flex: 1; min-height: 380px; }
  .hero-bottom {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-top: 28px;
    padding-top: 20px;
    border-top: 1px solid rgba(242,239,232,0.1);
  }
  .hero-bottom-label { font-size: 10px; letter-spacing: 0.14em; color: #8e99a3; }
  .hero-bottom-line { flex: 1; height: 1px; background: rgba(242,239,232,0.1); }
  @media (min-width: 1120px) {
    .hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: 24px; align-items: stretch; }
    .hero-copy { padding: 40px 0 32px; align-self: center; }
    .hero-visual { display: flex; }
    .hero-visual-frame { width: 100%; min-height: 560px; }
    .hero-canvas { min-height: 520px; }
  }
  @media (max-width: 640px) {
    .hero-visual-frame { min-height: 320px; }
    .hero-canvas { min-height: 280px; }
    .hero-actions .btn { width: 100%; justify-content: center; }
  }

  .methodology-strip { padding: 28px 0 24px; border-top: 1px solid var(--line-light); border-bottom: 1px solid var(--line-light); background: #ebe7de; }
  .methodology-inner { margin-bottom: 14px; }
  .methodology-label { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #646d76; }

  .manifesto-grid { display: grid; gap: 40px; }
  .manifesto-title { max-width: 820px; margin-top: 0; }
  .manifesto-principles { display: grid; gap: 0; border-top: 1px solid var(--line-light); }
  .principle { padding: 28px 0; border-bottom: 1px solid var(--line-light); }
  .principle-head { display: flex; align-items: baseline; gap: 18px; margin-bottom: 12px; }
  .principle-num { font-size: 12px; color: var(--signal); letter-spacing: 0.08em; }
  .principle p { max-width: 640px; line-height: 1.75; padding-left: 42px; }
  @media (min-width: 980px) {
    .manifesto-grid { grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr); gap: 64px; align-items: start; }
  }

  .section-head-row { display: grid; gap: 24px; margin-bottom: 40px; align-items: end; }
  .section-head-lead { max-width: 520px; line-height: 1.8; font-size: 17px; }
  .section-head-link { justify-self: start; font-size: 15px; font-weight: 500; display: inline-flex; align-items: center; }
  @media (min-width: 900px) {
    .section-head-row { grid-template-columns: minmax(0, 1fr) minmax(0, 0.55fr); }
    .section-head-link { justify-self: end; }
  }

  .service-index { border-top: 1px solid var(--line-light); }
  .service-row { border-bottom: 1px solid var(--line-light); }
  .service-row-trigger {
    width: 100%;
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) 40px;
    align-items: center;
    gap: 16px;
    padding: 28px 0;
    text-align: left;
  }
  .service-row-num { font-size: 12px; color: var(--muted-light); letter-spacing: 0.08em; transition: color var(--t-fast) var(--ease); }
  .service-row-title {
    font-size: clamp(1.4rem, 3.2vw, 2.5rem);
    line-height: 1.15;
    font-weight: 600;
    letter-spacing: -0.02em;
    transition: transform var(--t-ui) var(--ease), color var(--t-fast) var(--ease);
  }
  .service-row-arrow { color: var(--muted-light); display: flex; justify-content: flex-end; transition: transform var(--t-ui) var(--ease), color var(--t-fast) var(--ease); }
  .service-row.is-active .service-row-num,
  .service-row:hover .service-row-num { color: var(--signal); }
  .service-row.is-active .service-row-title,
  .service-row:hover .service-row-title { transform: translateX(8px); }
  .service-row.is-active .service-row-arrow,
  .service-row:hover .service-row-arrow { transform: translateX(6px); color: var(--signal); }
  .service-row-panel { display: grid; transition: grid-template-rows var(--t-ui) var(--ease); }
  .service-row-panel-inner { overflow: hidden; }
  .service-row-body {
    padding: 0 0 28px 64px;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 20px 40px;
  }
  .service-row-body p { max-width: 620px; line-height: 1.75; flex: 1 1 280px; }
  .service-row-link {
    display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 500;
    color: var(--ink); border-bottom: 1px solid rgba(20,24,28,0.3); padding-bottom: 4px;
  }
  .service-row-link:hover { color: var(--signal); border-color: var(--signal); }
  .service-row-diagram { padding: 0 0 28px 64px; color: var(--ink); }
  .mini-diagram { max-width: 100%; height: auto; display: block; }
  @media (min-width: 900px) {
    .service-row-panel-inner { display: grid; grid-template-columns: minmax(0, 1fr) 200px; align-items: start; gap: 32px; }
    .service-row-diagram { justify-self: end; padding-left: 0; }
  }
  @media (max-width: 640px) {
    .service-row-trigger { grid-template-columns: 36px minmax(0, 1fr) 28px; padding: 22px 0; }
    .service-row-body, .service-row-diagram { padding-left: 0; }
  }

  /* Process */
  .process-wrap { position: relative; margin-top: 16px; }
  .process-line {
    position: absolute; left: 0; right: 0; top: 28px; height: 1px; background: rgba(242,239,232,0.12);
    display: none;
  }
  .process-line-fill {
    display: block; width: 100%; height: 100%; background: linear-gradient(90deg, var(--signal), rgba(255,79,46,0.2));
    transform-origin: left; transform: scaleX(0); transition: transform 1200ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .process-line-fill.is-drawn { transform: scaleX(1); }
  .process-grid { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
  .process-step {
    padding: 28px 0; border-top: 1px solid rgba(242,239,232,0.12);
    opacity: 0; transform: translateY(16px);
    transition: opacity 600ms var(--ease), transform 600ms var(--ease);
  }
  .process-step.is-visible { opacity: 1; transform: none; }
  .process-marker { display: none; }
  .process-num { display: inline-block; font-size: 12px; color: var(--signal); letter-spacing: 0.1em; margin-bottom: 16px; }
  .process-title { font-size: 1.35rem; margin-bottom: 12px; color: var(--bone); }
  .process-text { line-height: 1.75; font-size: 15px; max-width: 300px; }
  .process-result { margin-top: 18px; font-size: 14px; line-height: 1.7; color: #d5dce2; max-width: 300px; }
  .process-result-label { color: #8e99a3; margin-right: 6px; font-size: 11px; letter-spacing: 0.04em; }
  @media (min-width: 1100px) {
    .process-line { display: block; }
    .process-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 28px; }
    .process-step { padding: 0; border-top: none; padding-top: 52px; }
    .process-marker { display: block; position: absolute; top: 22px; }
    .process-step { position: relative; }
    .process-marker { top: -30px; left: 0; }
    .process-marker-dot {
      display: block; width: 13px; height: 13px; border-radius: 50%; background: var(--graphite);
      border: 2px solid var(--signal); box-shadow: 0 0 0 4px var(--graphite);
    }
  }
  @media (max-width: 1099px) {
    .process-step { padding-left: 28px; position: relative; }
    .process-step::before {
      content: ''; position: absolute; left: 0; top: 34px; width: 9px; height: 9px; border-radius: 50%; background: var(--signal);
    }
    .process-step::after {
      content: ''; position: absolute; left: 4px; top: 48px; bottom: -10px; width: 1px; background: rgba(242,239,232,0.12);
    }
    .process-step:last-child::after { display: none; }
  }

  /* Advantages */
  .advantages-layout { display: grid; gap: 40px; align-items: start; }
  .advantages-list { display: flex; flex-direction: column; }
  .adv-item {
    display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 16px;
    padding: 28px 0; border-top: 1px solid var(--line-light);
  }
  .adv-item:last-child { border-bottom: 1px solid var(--line-light); }
  .adv-num { font-size: 12px; color: var(--signal); letter-spacing: 0.08em; padding-top: 5px; }
  @media (min-width: 980px) {
    .advantages-layout { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: 64px; }
    .advantages-sticky { position: sticky; top: 96px; }
  }

  .metrics-strip {
    margin-top: 56px; padding-top: 32px; border-top: 1px solid var(--line-light);
    display: grid; gap: 28px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }
  .metric-value { font-size: clamp(2.4rem, 5vw, 4rem); line-height: 1; font-weight: 600; letter-spacing: -0.03em; }
  .metric-label { margin-top: 12px; font-size: 15px; line-height: 1.7; max-width: 260px; }

  .proof-strip {
    margin-top: 56px; padding-top: 32px; border-top: 1px solid var(--line-light);
    display: grid; gap: 28px;
  }
  .proof-item { display: flex; gap: 18px; align-items: flex-start; }
  .proof-icon {
    width: 42px; height: 42px; flex-shrink: 0; border: 1px solid var(--line-light); border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center; color: var(--signal); font-size: 18px;
  }
  .proof-title { font-weight: 600; margin-bottom: 6px; font-size: 17px; }
  .proof-item .muted { font-size: 15px; line-height: 1.75; max-width: 340px; }
  @media (min-width: 900px) { .proof-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; } }

  /* Cases preview */
  .cases-preview-grid { display: grid; gap: 24px; }
  .case-preview {
    border: 1px solid var(--line-light); padding: 28px; background: #f7f4ee;
    min-height: 100%; display: flex; flex-direction: column; position: relative;
    transition: transform var(--t-ui) var(--ease), border-color var(--t-ui) var(--ease);
  }
  .case-preview:hover { transform: translateY(-2px); border-color: rgba(20,24,28,0.28); }
  .case-preview-top { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; margin-bottom: 24px; flex-wrap: wrap; }
  .case-preview-meta { display: flex; flex-wrap: wrap; gap: 8px; }
  .case-demo { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #8a6a5a; background: rgba(255,79,46,0.08); padding: 6px 8px; border-radius: 4px; }
  .case-preview-title { font-size: clamp(1.4rem, 2.6vw, 2rem); line-height: 1.15; letter-spacing: -0.02em; max-width: 640px; }
  .case-preview-link::after { content: ''; position: absolute; inset: 0; }
  .case-preview-link:hover { color: inherit; }
  .case-preview-metrics { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 24px; }
  .case-metric {
    font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; color: var(--ink);
    padding-left: 14px; position: relative;
  }
  .case-metric::before { content: ''; position: absolute; left: 0; top: 0.55em; width: 6px; height: 1px; background: var(--signal); }
  .case-preview-footer {
    margin-top: auto; padding-top: 28px; display: flex; justify-content: space-between; gap: 16px;
    font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted-light);
  }
  .case-preview-arrow { font-size: 18px; transition: transform var(--t-fast) var(--ease); }
  .case-preview:hover .case-preview-arrow { transform: translateX(6px); color: var(--signal); }
  @media (min-width: 900px) { .cases-preview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

  /* FAQ */
  .faq-layout { display: grid; gap: 40px; align-items: start; }
  @media (min-width: 980px) { .faq-layout { grid-template-columns: minmax(0, 0.55fr) minmax(0, 1.45fr); gap: 64px; } }
`;
