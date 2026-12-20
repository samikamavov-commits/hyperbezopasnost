import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { LogoMark, LogoWordmark } from './Logo';
import { Button } from './Button';
import { cn } from '@/lib/utils';
import { useLockBody } from '@/lib/hooks';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastY = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 8) {
        setHidden(y > 120 && delta > 0 && !open);
        lastY.current = y;
      }
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector<HTMLElement>('a, button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusables || focusables.length === 0) return;
      const list = Array.from(focusables);
      const firstEl = list[0];
      const lastEl = list[list.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">К содержимому</a>
      <header className={cn('site-header', scrolled && 'is-scrolled', hidden && 'is-hidden')}>
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="Гипербезопасность — на главную">
            <LogoMark className="brand-mark" />
            <LogoWordmark />
          </Link>

          <nav className="main-nav" aria-label="Основная навигация">
            <ul>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    end={item.href === '/'}
                    className={({ isActive }) => cn('nav-link', isActive && 'is-active')}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-cta">
            <Button to="/contacts" variant="primary" arrow>Обсудить проект</Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-toggle-lines" aria-hidden="true">
              <span /><span /><span />
            </span>
          </button>
        </div>
        <div className="read-progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={cn('mobile-menu', open && 'is-open')}
        aria-hidden={!open}
      >
        <nav aria-label="Мобильная навигация">
          <ul>
            {site.nav.map((item, i) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) => cn('nav-link', isActive && 'is-active')}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                >
                  <span className="nav-index">0{i + 1}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-cta">
          <Button to="/contacts" variant="primary" arrow onClick={() => setOpen(false)} className="w-full">
            Обсудить проект
          </Button>
        </div>
        <div className="mobile-contacts">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.telegramHref} target="_blank" rel="noopener noreferrer">{site.telegram}</a>
          <span>{site.city}</span>
        </div>
      </div>
    </>
  );
}
