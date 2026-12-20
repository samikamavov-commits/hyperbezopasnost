import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/Home';
import { ServicesPage } from './pages/Services';
import { CasesPage } from './pages/Cases';
import { AboutPage } from './pages/About';
import { ContactsPage } from './pages/Contacts';
import { PrivacyPage } from './pages/Privacy';
import { NotFoundPage } from './pages/NotFound';

function AnimatedRoutes() {
  const location = useLocation();

  // Simple page transition via View Transitions API where supported.
  useEffect(() => {
    // no-op: ScrollToTop handles position. View transitions are progressive enhancement.
  }, [location.pathname]);

  return (
    <Routes location={location}>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/cases" element={<CasesPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contacts" element={<ContactsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function RouteAnnouncer() {
  const location = useLocation();
  useEffect(() => {
    const el = document.getElementById('route-announcer');
    if (el) {
      const name = document.title || 'Страница';
      el.textContent = `Переход: ${name}`;
    }
  }, [location.pathname]);
  return <div id="route-announcer" className="sr-only" aria-live="polite" aria-atomic="true" />;
}

// На GitHub Pages сайт живёт в подпапке (/hyperbezopasnost/), поэтому роутеру нужен basename из base в vite.config.ts
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <RouteAnnouncer />
      <Header />
      <div id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <AnimatedRoutes />
      </div>
      <Footer />
    </BrowserRouter>
  );
}
