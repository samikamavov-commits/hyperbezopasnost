import { Link } from 'react-router-dom';
import { site } from '@/data/site';
import { legal } from '@/data/legal';
import { LogoMark, LogoWordmark } from './Logo';
import { SectionLabel } from './SectionLabel';
import { Button } from './Button';

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="Гипербезопасность — на главную">
              <LogoMark className="brand-mark" />
              <LogoWordmark />
            </Link>
            <p>{site.tagline}. Находим реальные риски и помогаем их устранить.</p>
            <div style={{ marginTop: 28 }}>
              <Button to="/contacts" variant="primary" arrow>Обсудить проект</Button>
            </div>
          </div>

          <div className="footer-col">
            <h3>Услуги</h3>
            <ul>
              <li><Link className="link-underline" to="/services#external-pentest">Пентест периметра</Link></li>
              <li><Link className="link-underline" to="/services#app-pentest">Пентест приложений и API</Link></li>
              <li><Link className="link-underline" to="/services#compliance-audit">Аудит и комплаенс</Link></li>
              <li><Link className="link-underline" to="/services#soc-monitoring">Мониторинг и SOC</Link></li>
              <li><Link className="link-underline" to="/services#training-phishing">Обучение</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Компания</h3>
            <ul>
              <li><Link className="link-underline" to="/about">О компании</Link></li>
              <li><Link className="link-underline" to="/cases">Кейсы</Link></li>
              <li><Link className="link-underline" to="/services">Все услуги</Link></li>
              <li><Link className="link-underline" to="/contacts">Контакты</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Контакты</h3>
            <ul>
              <li><a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="link-underline" href={site.telegramHref} target="_blank" rel="noopener noreferrer">{site.telegram}</a></li>
              <li><a className="link-underline" href={site.phoneHref}>{site.phone}</a></li>
              <li><span>{site.address}</span></li>
              <li><span style={{ color: '#8d98a3' }}>{site.workHours}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <p>© {CURRENT_YEAR} {legal.companyName}. Все права защищены.</p>
            <p>{legal.inn !== '[ИНН]' ? `ИНН ${legal.inn} · ` : ''}{legal.ogrn !== '[ОГРН]' ? `ОГРН ${legal.ogrn}` : 'Юридические реквизиты: [уточняются]'}</p>
          </div>
          <div className="footer-bottom-links">
            <Link className="link-underline" to="/privacy">Политика конфиденциальности</Link>
            <a className="link-underline" href={`${import.meta.env.BASE_URL}.well-known/security.txt`}>security.txt</a>
            <a className="link-underline" href={`mailto:${site.email}?subject=${encodeURIComponent('Сообщение об уязвимости')}`}>Сообщить об уязвимости</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function CtaBand({
  title = 'Начнём с разговора о вашей инфраструктуре',
  text = 'Расскажите о задаче — предложим, с чего начать, и какой формат проверки подойдёт.',
  buttonLabel = 'Обсудить проект',
  to = '/contacts',
  index = '07',
}: {
  title?: string;
  text?: string;
  buttonLabel?: string;
  to?: string;
  index?: string;
}) {
  return (
    <section className="section section-dark grain" aria-labelledby="cta-band-title">
      <div className="container">
        <SectionLabel index={index} label="Следующий шаг" />
        <div className="cta-band-grid">
          <div>
            <h2 id="cta-band-title" style={{ maxWidth: 980 }}>{title}</h2>
            <p className="muted" style={{ marginTop: 24, maxWidth: 640, fontSize: 18, lineHeight: 1.75 }}>{text}</p>
          </div>
          <div className="cta-band-action">
            <Button to={to} variant="primary" arrow>{buttonLabel}</Button>
          </div>
        </div>
      </div>
      <style>{`
        .cta-band-grid { display: grid; gap: 32px; align-items: end; }
        .cta-band-action { display: flex; align-items: flex-start; }
        @media (min-width: 900px) {
          .cta-band-grid { grid-template-columns: minmax(0, 1fr) auto; }
          .cta-band-action { justify-content: flex-end; padding-bottom: 8px; }
        }
      `}</style>
    </section>
  );
}
