import { Seo } from '@/components/Seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionLabel } from '@/components/SectionLabel';
import { Reveal } from '@/components/Reveal';
import { CtaBand } from '@/components/Footer';
import { team } from '@/data/team';
import { Shield, Eye, Lock, CheckCircle2 } from 'lucide-react';

const principles = [
  { icon: Eye, title: 'Сначала контекст', text: 'Начинаем с того, что важно для бизнеса: какие системы критичны, где риск потерь, какие ограничения есть у команды.' },
  { icon: CheckCircle2, title: 'Только подтверждённые находки', text: 'Проверяем гипотезы вручную и не перегружаем отчёт шумом. Вы получаете то, что реально воспроизводится и имеет значение.' },
  { icon: Lock, title: 'Прозрачность и NDA', text: 'Заранее согласовываем границы работ, каналы связи и правила обращения с данными. Конфиденциальность — не опция.' },
  { icon: Shield, title: 'Доводим до исправления', text: 'Объясняем находки, помогаем расставить приоритеты и делаем ретест. Цель — сниженный риск, а не формальный документ.' },
];

const expertise = [
  { group: 'Методологии', items: ['OWASP ASVS / Top 10 / MASVS', 'PTES', 'NIST', 'MITRE ATT&CK'] },
  { group: 'Стандарты и требования', items: ['ISO/IEC 27001', 'PCI DSS', 'ГОСТ Р 57580', 'Требования ФСТЭК', '152-ФЗ'] },
  { group: 'Технические области', items: ['Внешний периметр', 'Web / API / Mobile', 'Active Directory', 'Облака и контейнеры', 'Secure SDLC'] },
];

const dataSafety = [
  { title: 'NDA и правила работы', text: 'Подписываем NDA и фиксируем границы тестирования до начала работ.' },
  { title: 'Минимальные привилегии', text: 'Запрашиваем только те доступы, которые нужны для согласованного скоупа.' },
  { title: 'Защищённый обмен', text: 'Используем согласованные каналы передачи отчётов и артефактов.' },
  { title: 'Минимизация данных', text: 'В доказательствах фиксируем только необходимый объём информации.' },
  { title: 'Обращение с артефактами', text: 'Хранение и удаление материалов согласуем с клиентом после завершения проекта.' },
];

export function AboutPage() {
  return (
    <>
      <Seo
        title="О компании"
        description="Гипербезопасность — команда практической кибербезопасности. Думаем как атакующий, работаем на бизнес: пентест, аудит, защита и обучение."
        path="/about"
      />

      <section className="page-hero grain">
        <div className="container">
          <Breadcrumbs items={[{ label: 'О компании' }]} />
          <div className="page-hero-grid">
            <div>
              <p className="section-label"><span>01</span><span aria-hidden="true">/</span><span>О компании</span></p>
              <h1>Команда, которая думает как атакующий, <span className="signal">а работает на бизнес.</span></h1>
            </div>
            <p className="muted" style={{ maxWidth: 500, lineHeight: 1.8 }}>
              Мы помогаем компаниям видеть реальную картину рисков: находить уязвимости, расставлять приоритеты
              и доводить защиту до рабочего состояния.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="about-manifesto">
        <div className="container manifesto-two-col">
          <div>
            <SectionLabel index="02" label="Манифест" />
            <h2 id="about-manifesto">Безопасность — это не набор инструментов.</h2>
          </div>
          <div className="manifesto-copy">
            <p>
              Инструменты важны, но сами по себе они не дают защиты. Важнее понять, как устроена ваша система,
              что для бизнеса действительно критично и где злоумышленник получит наибольший эффект.
            </p>
            <p>
              Мы строим работу вокруг этого: проверяем гипотезы, подтверждаем находки, объясняем последствия
              человеческим языком и помогаем команде закрыть риски. Спокойно, точно, без давления страхом.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" style={{ paddingTop: 0 }} aria-labelledby="principles-title">
        <div className="container">
          <SectionLabel index="03" label="Принципы" />
          <h2 id="principles-title" style={{ marginBottom: 40 }}>Как мы работаем.</h2>
          <div className="principles-grid">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 60}>
                  <article className="principle-card">
                    <div className="principle-card-top">
                      <span className="principle-icon"><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
                      <span className="mono principle-num">0{i + 1}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p className="muted" style={{ marginTop: 12, lineHeight: 1.75 }}>{p.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-dark grain" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head-row">
            <div>
              <SectionLabel index="04" label="Команда" />
              <h2 id="team-title">Люди, которые отвечают за результат.</h2>
            </div>
            <p className="muted section-head-lead">
              Публичные профили команды будут добавлены после согласования. Сейчас — роли и зоны ответственности.
            </p>
          </div>
          <div className="team-grid">
            {team.map((m, i) => (
              <Reveal key={i} delay={i * 60}>
                <article className="team-card">
                  <div className="team-avatar" aria-hidden="true">
                    <span className="mono">{m.name === '[Имя Фамилия]' ? `G${i + 1}` : m.name.split(' ').map((p) => p[0]).slice(0,2).join('')}</span>
                  </div>
                  <p className="team-name">{m.name}</p>
                  <p className="team-role">{m.role}</p>
                  <p className="team-focus muted">{m.focus}</p>
                  <p className="team-exp muted">{m.experience}</p>
                  {m.placeholder && <p className="team-placeholder mono">плейсхолдер — заменить реальным профилем</p>}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="expertise-title">
        <div className="container expertise-layout">
          <div>
            <SectionLabel index="05" label="Экспертиза" />
            <h2 id="expertise-title">Методологии и стандарты, на которые мы опираемся.</h2>
            <p className="muted" style={{ marginTop: 24, maxWidth: 480, lineHeight: 1.8 }}>
              Используем признанные методологии в работе и помогаем учитывать требования регуляторов и стандартов.
              Мы не заявляем о сертификациях, если они не подтверждены документально.
            </p>
          </div>
          <div className="expertise-groups">
            {expertise.map((g) => (
              <div className="expertise-group" key={g.group}>
                <p className="expertise-group-label mono">{g.group}</p>
                <ul className="expertise-items">
                  {g.items.map((item) => (
                    <li key={item} className="expertise-item">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" style={{ paddingTop: 0 }} aria-labelledby="data-safety-title">
        <div className="container">
          <SectionLabel index="06" label="Как мы защищаем ваши данные" />
          <div className="section-head-row">
            <h2 id="data-safety-title">Доверие начинается с аккуратной работы.</h2>
            <p className="muted section-head-lead">Проекты по безопасности требуют особой дисциплины. Мы заранее договариваемся о правилах и придерживаемся их.</p>
          </div>
          <div className="safety-grid">
            {dataSafety.map((s, i) => (
              <div className="safety-item" key={s.title}>
                <span className="mono safety-num">0{i + 1}</span>
                <h3 className="safety-title">{s.title}</h3>
                <p className="muted" style={{ marginTop: 10, lineHeight: 1.75, fontSize: 15 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand index="07" title="Нужна команда, которой можно доверить проверку?" text="Расскажите о системе и задаче — предложим формат работы и следующий шаг." />

      <style>{styles}</style>
    </>
  );
}

const styles = `
  .manifesto-two-col { display:grid; gap:32px; align-items:start; }
  .manifesto-copy { display:flex; flex-direction:column; gap:18px; max-width:680px; }
  .manifesto-copy p { line-height:1.85; color:var(--muted-light); font-size:18px; }
  @media (min-width:900px) { .manifesto-two-col { grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr); gap:64px; } }
  .principles-grid { display:grid; gap:20px; grid-template-columns:1fr; }
  .principle-card { padding:28px; border:1px solid var(--line-light); background:#f7f4ee; min-height:100%; }
  .principle-card-top { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:22px; }
  .principle-icon { width:46px; height:46px; border:1px solid var(--line-light); border-radius:8px; display:inline-flex; align-items:center; justify-content:center; color:var(--signal); }
  .principle-num { font-size:12px; color:var(--muted-light); }
  @media (min-width:700px) { .principles-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media (min-width:1200px) { .principles-grid { grid-template-columns:repeat(4,minmax(0,1fr)); } }

  .section-head-row { display:grid; gap:24px; margin-bottom:40px; align-items:end; }
  .section-head-lead { max-width:520px; line-height:1.8; font-size:17px; }
  @media (min-width:900px) { .section-head-row { grid-template-columns:minmax(0,1fr) minmax(0,0.55fr); } }
  .team-grid { display:grid; gap:20px; grid-template-columns:1fr; }
  .team-card { padding:28px; border:1px solid rgba(242,239,232,0.12); background:rgba(255,255,255,0.02); min-height:100%; }
  .team-avatar { width:64px; height:64px; border-radius:50%; border:1px solid rgba(242,239,232,0.18); display:flex; align-items:center; justify-content:center; color:var(--signal); margin-bottom:20px; font-size:14px; letter-spacing:0.08em; background:rgba(255,79,46,0.06); }
  .team-name { font-size:1.2rem; font-weight:600; color:var(--bone); margin-bottom:6px; }
  .team-role { color:#d8dfe5; font-size:15px; line-height:1.6; margin-bottom:16px; min-height:2.8em; }
  .team-focus { font-size:14px; line-height:1.7; margin-bottom:10px; }
  .team-exp { font-size:14px; line-height:1.7; }
  .team-placeholder { margin-top:18px; font-size:10px; letter-spacing:0.06em; text-transform:uppercase; color:#8e99a3; }
  @media (min-width:700px) { .team-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media (min-width:1200px) { .team-grid { grid-template-columns:repeat(4,minmax(0,1fr)); } }

  .expertise-layout { display:grid; gap:40px; }
  .expertise-groups { display:grid; gap:28px; }
  .expertise-group { padding-top:24px; border-top:1px solid var(--line-light); }
  .expertise-group-label { font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:var(--muted-light); margin-bottom:16px; }
  .expertise-items { list-style:none; padding:0; margin:0; display:flex; flex-wrap:wrap; gap:10px; }
  .expertise-item { padding:10px 14px; border:1px solid var(--line-light); border-radius:6px; font-size:14px; color:var(--ink); background:#f7f4ee; }
  @media (min-width:980px) { .expertise-layout { grid-template-columns:minmax(0,0.75fr) minmax(0,1.25fr); gap:64px; align-items:start; } }

  .safety-grid { display:grid; gap:0; border-top:1px solid var(--line-light); }
  .safety-item { padding:24px 0; border-bottom:1px solid var(--line-light); display:grid; grid-template-columns:44px minmax(0,1fr); gap:8px 16px; align-items:start; }
  .safety-num { font-size:12px; color:var(--signal); letter-spacing:0.08em; padding-top:5px; grid-row:span 2; }
  .safety-title { font-size:1.1rem; }
  @media (min-width:900px) { .safety-grid { grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:48px; } .safety-item { grid-template-columns:44px minmax(0,1fr); } }
`;
