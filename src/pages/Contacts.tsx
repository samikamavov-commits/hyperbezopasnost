import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionLabel } from '@/components/SectionLabel';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { submitLead } from '@/lib/submitLead';

type FormState = {
  name: string;
  company: string;
  contact: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
  nda: boolean;
  website: string; // honeypot
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: '', company: '', contact: '', phone: '', service: '', message: '', consent: false, nda: false, website: '',
};

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Укажите имя — так мы будем обращаться к вам.';
  if (v.company.trim().length < 2) e.company = 'Укажите компанию или название проекта.';
  const contact = v.contact.trim();
  if (!contact) e.contact = 'Укажите email или Telegram для связи.';
  else {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isTg = /^@?[a-zA-Z0-9_]{4,}$/.test(contact) || contact.includes('t.me/');
    if (!isEmail && !isTg) e.contact = 'Похоже на опечатку. Укажите рабочий email или Telegram.';
  }
  if (!v.service) e.service = 'Выберите услугу, чтобы мы лучше подготовились к разговору.';
  if (v.message.trim().length < 20) e.message = 'Опишите задачу чуть подробнее — хотя бы пару предложений.';
  if (!v.consent) e.consent = 'Нужно согласие на обработку данных, чтобы мы могли ответить на запрос.';
  if (v.phone.trim()) {
    const digits = v.phone.replace(/\D/g, '');
    if (digits.length > 0 && digits.length < 10) e.phone = 'Проверьте номер телефона.';
  }
  return e;
}

export function ContactsPage() {
  const location = useLocation();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'demo'>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sp = new URLSearchParams(location.search);
    const svc = sp.get('service');
    if (svc && services.some((s) => s.id === svc)) {
      setForm((f) => ({ ...f, service: svc }));
    }
  }, [location.search]);

  const serviceOptions = useMemo(() => services.map((s) => ({ id: s.id, label: s.title })), []);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => {
      const next = { ...f, [key]: value };
      if (touched[key]) {
        const e = validate(next);
        setErrors((prev) => ({ ...prev, [key]: e[key] }));
      }
      return next;
    });
  };
  const blur = (key: keyof FormState) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validate(form)[key] }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setStatusMsg('');
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched({ name: true, company: true, contact: true, phone: true, service: true, message: true, consent: true, nda: true });
    const keys = Object.keys(nextErrors) as (keyof FormState)[];
    if (keys.length > 0) {
      const first = keys[0];
      const el = document.getElementById(`field-${first}`);
      el?.focus();
      errorSummaryRef.current?.focus();
      return;
    }
    if (form.website) {
      // Honeypot filled: silently accept.
      setStatus('success');
      setStatusMsg('Спасибо. Мы получили вашу заявку и ответим в ближайшее время.');
      setForm(initial);
      return;
    }
    setStatus('sending');
    const result = await submitLead({
      name: form.name.trim(),
      company: form.company.trim(),
      contact: form.contact.trim(),
      phone: form.phone.trim() || undefined,
      service: form.service,
      message: form.message.trim(),
      nda: form.nda,
      consent: form.consent,
      source: window.location.href,
      submittedAt: new Date().toISOString(),
    }, site.formEndpoint);

    if (result.ok) {
      setStatus('success');
      setStatusMsg('Спасибо. Заявка отправлена. Мы изучим задачу и ответим в ближайшее рабочее время с предложением следующего шага.');
      setForm(initial);
      setTouched({});
      setErrors({});
    } else if (result.mode === 'demo') {
      setStatus('demo');
      setStatusMsg(result.message);
    } else {
      setStatus('error');
      setStatusMsg(result.message);
    }
  };

  return (
    <>
      <Seo
        title="Контакты"
        description="Свяжитесь с «Гипербезопасностью»: обсудим задачу, подскажем формат проверки и следующие шаги. NDA по умолчанию."
        path="/contacts"
      />

      <section className="page-hero grain">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Контакты' }]} />
          <div className="page-hero-grid">
            <div>
              <p className="section-label"><span>01</span><span aria-hidden="true">/</span><span>Контакты</span></p>
              <h1>Расскажите о задаче — <span className="signal">предложим, с чего начать.</span></h1>
            </div>
            <p className="muted" style={{ maxWidth: 500, lineHeight: 1.8 }}>
              Коротко опишите систему и контекст. Мы зададим несколько уточняющих вопросов и предложим формат работы.
              {site.responseTime ? ` ${site.responseTime}.` : ''}
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="contact-form-title">
        <div className="container contact-layout">
          <div className="contact-form-wrap">
            <SectionLabel index="02" label="Заявка" />
            <h2 id="contact-form-title">Обсудить проект</h2>
            <p className="muted" style={{ marginTop: 16, marginBottom: 28, maxWidth: 620, lineHeight: 1.75 }}>
              Не нужен подробный бриф. Достаточно общего контекста: что за система, какой срок и что вас беспокоит.
            </p>

            <div ref={errorSummaryRef} tabIndex={-1} aria-live="polite">
              {Object.keys(errors).length > 0 && Object.values(touched).some(Boolean) && status !== 'success' && (
                <div className="form-status error" role="alert" style={{ marginBottom: 20 }}>
                  Пожалуйста, проверьте поля формы — некоторые данные нужно уточнить.
                </div>
              )}
              {status === 'success' && <div className="form-status success" role="status">{statusMsg}</div>}
              {status === 'demo' && <div className="form-status info" role="status">{statusMsg}</div>}
              {status === 'error' && <div className="form-status error" role="alert">{statusMsg}</div>}
            </div>

            <form className="contact-form" onSubmit={onSubmit} noValidate>
              {/* Honeypot */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="field-website">Сайт</label>
                <input id="field-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} />
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="field-name">Имя <span className="req">*</span></label>
                  <input id="field-name" name="name" className="input" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} required />
                  <p className="field-error" id="err-name">{errors.name || ''}</p>
                </div>
                <div className="field">
                  <label htmlFor="field-company">Компания <span className="req">*</span></label>
                  <input id="field-company" name="company" className="input" autoComplete="organization" value={form.company} onChange={(e) => set('company', e.target.value)} onBlur={() => blur('company')} aria-invalid={!!errors.company} aria-describedby={errors.company ? 'err-company' : undefined} required />
                  <p className="field-error" id="err-company">{errors.company || ''}</p>
                </div>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="field-contact">Рабочий email или Telegram <span className="req">*</span></label>
                  <input id="field-contact" name="contact" className="input" autoComplete="email" placeholder="name@company.ru или @username" value={form.contact} onChange={(e) => set('contact', e.target.value)} onBlur={() => blur('contact')} aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'err-contact' : 'hint-contact'} required />
                  <p className="field-hint" id="hint-contact">Предпочитаемый канал связи.</p>
                  <p className="field-error" id="err-contact">{errors.contact || ''}</p>
                </div>
                <div className="field">
                  <label htmlFor="field-phone">Телефон <span className="optional">(необязательно)</span></label>
                  <input id="field-phone" name="phone" className="input" autoComplete="tel" inputMode="tel" placeholder="+7 ___ ___-__-__" value={form.phone} onChange={(e) => set('phone', e.target.value)} onBlur={() => blur('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} />
                  <p className="field-error" id="err-phone">{errors.phone || ''}</p>
                </div>
              </div>

              <div className="field">
                <label htmlFor="field-service">Услуга <span className="req">*</span></label>
                <select id="field-service" name="service" className="input" value={form.service} onChange={(e) => set('service', e.target.value)} onBlur={() => blur('service')} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'err-service' : undefined} required>
                  <option value="">Выберите услугу</option>
                  {serviceOptions.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  <option value="other">Другое / пока не знаю</option>
                </select>
                <p className="field-error" id="err-service">{errors.service || ''}</p>
              </div>

              <div className="field">
                <label htmlFor="field-message">Кратко о задаче <span className="req">*</span></label>
                <textarea id="field-message" name="message" className="input" rows={6} value={form.message} onChange={(e) => set('message', e.target.value)} onBlur={() => blur('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : 'hint-message'} placeholder="Например: нужен пентест личного кабинета и API перед запуском. 2 роли пользователей, тестовая среда есть." required />
                <p className="field-hint" id="hint-message">Не указывайте пароли, ключи и чувствительные данные.</p>
                <p className="field-error" id="err-message">{errors.message || ''}</p>
              </div>

              <div className="form-checks">
                <div className="field">
                  <label className="checkbox-row">
                    <input type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} onBlur={() => blur('consent')} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'err-consent' : undefined} required />
                    <span>Согласен на обработку персональных данных и ознакомился с <Link to="/privacy">политикой конфиденциальности</Link>. <span className="req">*</span></span>
                  </label>
                  <p className="field-error" id="err-consent">{errors.consent || ''}</p>
                </div>
                <label className="checkbox-row">
                  <input type="checkbox" checked={form.nda} onChange={(e) => set('nda', e.target.checked)} />
                  <span>Нужен NDA до передачи деталей</span>
                </label>
              </div>

              <div className="form-submit">
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  <span>{status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}</span>
                </button>
                <p className="muted form-submit-note">Нажимая кнопку, вы отправляете заявку на обсуждение проекта. Это не публичная оферта.</p>
              </div>
            </form>
          </div>

          <aside className="contact-aside" aria-label="Контактная информация">
            <div className="contact-card">
              <p className="mono contact-card-label">Контакты</p>
              <ul className="contact-list">
                <li><span className="contact-list-label">Email</span><a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><span className="contact-list-label">Telegram</span><a className="link-underline" href={site.telegramHref} target="_blank" rel="noopener noreferrer">{site.telegram}</a></li>
                <li><span className="contact-list-label">Телефон</span><a className="link-underline" href={site.phoneHref}>{site.phone}</a></li>
                <li><span className="contact-list-label">Город</span><span>{site.city}</span></li>
                <li><span className="contact-list-label">Часы работы</span><span>{site.workHours}</span></li>
              </ul>
            </div>

            <div className="contact-card">
              <p className="mono contact-card-label">Что будет дальше</p>
              <ol className="next-steps">
                <li><span className="next-step-num mono">01</span><span>Мы уточним задачу и контекст в ответном сообщении.</span></li>
                <li><span className="next-step-num mono">02</span><span>Предложим формат: пентест, аудит, защита или консультация.</span></li>
                <li><span className="next-step-num mono">03</span><span>Согласуем скоуп, сроки и следующий шаг.</span></li>
              </ol>
            </div>

            <div className="contact-card contact-card-signal">
              <p className="mono contact-card-label">Инцидент уже происходит?</p>
              <p className="contact-incident-text">Напишите на <a className="link-underline" href={`mailto:${site.emergencyContact}`}>{site.emergencyContact}</a> с темой «Инцидент». Кратко опишите, что наблюдаете.</p>
              <p className="contact-incident-note">{site.emergencyNote}</p>
            </div>

            {site.pgp.fingerprint && (
              <div className="contact-card">
                <p className="mono contact-card-label">PGP</p>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.7, wordBreak: 'break-word' }}>
                  Отпечаток: <span className="mono" style={{ fontSize: 12 }}>{site.pgp.fingerprint}</span>
                </p>
                {site.pgp.keyUrl && <a className="link-underline" href={site.pgp.keyUrl} style={{ marginTop: 10, display: 'inline-block' }}>Скачать ключ</a>}
              </div>
            )}
          </aside>
        </div>
      </section>

      <style>{styles}</style>
    </>
  );
}

const styles = `
  .contact-layout { display:grid; gap:40px; align-items:start; }
  .contact-form { margin-top:8px; display:flex; flex-direction:column; gap:20px; }
  .form-grid { display:grid; gap:20px; }
  .req { color: var(--signal); }
  .optional { color: var(--muted-light); font-weight:400; }
  .form-checks { display:flex; flex-direction:column; gap:16px; padding-top:8px; }
  .form-submit { display:flex; flex-wrap:wrap; align-items:center; gap:16px 24px; padding-top:8px; }
  .form-submit-note { font-size:13px; line-height:1.7; max-width:420px; }
  .hp-field { position:absolute; left:-9999px; width:1px; height:1px; overflow:hidden; }
  @media (min-width:700px) { .form-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }

  .contact-aside { display:flex; flex-direction:column; gap:20px; }
  .contact-card { padding:24px; border:1px solid var(--line-light); background:#f7f4ee; }
  .contact-card-label { font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:var(--muted-light); margin-bottom:18px; display:block; }
  .contact-list { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:14px; }
  .contact-list li { display:flex; flex-direction:column; gap:4px; font-size:15px; line-height:1.6; }
  .contact-list-label { font-size:12px; color:var(--muted-light); }
  .next-steps { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:16px; }
  .next-steps li { display:flex; gap:14px; font-size:15px; line-height:1.7; color:var(--muted-light); }
  .next-step-num { color:var(--signal); font-size:11px; letter-spacing:0.06em; padding-top:4px; flex-shrink:0; }
  .contact-card-signal { border-color: rgba(255,79,46,0.25); background: #fbf3f0; }
  .contact-incident-text { font-size:15px; line-height:1.75; color:var(--ink); }
  .contact-incident-note { margin-top:14px; font-size:13px; line-height:1.75; color:var(--muted-light); }
  @media (min-width:1100px) { .contact-layout { grid-template-columns:minmax(0,1.25fr) minmax(0,0.75fr); gap:56px; } .contact-aside { position:sticky; top:96px; } }
`;
