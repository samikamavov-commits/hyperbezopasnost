import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { Button } from '@/components/Button';

export function NotFoundPage() {
  return (
    <>
      <Seo title="Страница не найдена" description="Такой страницы нет на сайте «Гипербезопасность»." path="/404" noindex />
      <section className="section section-dark grain notfound">
        <div className="container notfound-inner">
          <p className="mono notfound-code">404</p>
          <p className="section-label" style={{ justifyContent: 'center' }}><span>ОШИБКА</span><span aria-hidden="true">/</span><span>МАРШРУТ НЕ НАЙДЕН</span></p>
          <h1 className="notfound-title">Такой страницы нет — <span className="signal">периметр проверен.</span></h1>
          <p className="muted notfound-text">Ссылка устарела, или в адресе есть опечатка. Главная страница и навигация на месте.</p>
          <div className="notfound-actions">
            <Button to="/" variant="primary" arrow>На главную</Button>
            <Button to="/contacts" variant="outline-light">Связаться с нами</Button>
          </div>
          <div className="notfound-links mono">
            <Link to="/services" className="link-underline">Услуги</Link>
            <Link to="/cases" className="link-underline">Кейсы</Link>
            <Link to="/about" className="link-underline">О компании</Link>
          </div>
        </div>
      </section>
      <style>{`
        .notfound { min-height: calc(100svh - 84px); display:flex; align-items:center; padding-top: calc(120px + env(safe-area-inset-top)); }
        .notfound-inner { text-align:center; max-width: 920px; }
        .notfound-code { font-size: clamp(5rem, 16vw, 12rem); line-height:0.85; letter-spacing:-0.05em; color: transparent; -webkit-text-stroke: 1px rgba(242,239,232,0.35); margin-bottom: 24px; }
        .notfound-title { max-width: 980px; margin-inline:auto; }
        .notfound-text { margin: 24px auto 0; max-width: 560px; line-height:1.8; font-size:18px; color:#b8c2cc; }
        .notfound-actions { margin-top:36px; display:flex; flex-wrap:wrap; gap:14px; justify-content:center; }
        .notfound-links { margin-top:40px; display:flex; flex-wrap:wrap; gap:12px 24px; justify-content:center; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#aab4bd; }
      `}</style>
    </>
  );
}
