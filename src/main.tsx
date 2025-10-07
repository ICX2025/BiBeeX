import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import App from './App.tsx';
import ThankYou from './pages/ThankYou.tsx';
import ExclusiveTier from './pages/ExclusiveTier.tsx';
import './index.css';

function MetaUpdater() {
  const location = useLocation();

  useEffect(() => {
    const metaRobots = document.querySelector('meta[name="robots"]');

    if (location.pathname === '/exclusive-tier') {
      if (metaRobots) {
        metaRobots.setAttribute('content', 'noindex,nofollow');
      } else {
        const meta = document.createElement('meta');
        meta.name = 'robots';
        meta.content = 'noindex,nofollow';
        document.head.appendChild(meta);
      }
    } else {
      if (metaRobots) {
        metaRobots.setAttribute('content', 'index,follow');
      }
    }
  }, [location]);

  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <MetaUpdater />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/exclusive-tier" element={<ExclusiveTier />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
