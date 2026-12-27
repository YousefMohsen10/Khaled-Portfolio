import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import Loader      from './components/Loader';
import Cursor      from './components/Cursor';
import Nav         from './components/Nav';
import MobileMenu  from './components/MobileMenu';
import Hero        from './components/Hero';
import WorkShowcase from './components/WorkShowcase';
import Contact     from './components/Contact';
import Footer      from './components/Footer';
import BackToTop   from './components/BackToTop';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname);
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  const navigate = (nextPath) => {
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isPortfolioRoute = path === '/photos' || path === '/reels';

  return (
    <ThemeProvider>
      <Loader />
      <Cursor />
      <Nav onMenuOpen={() => setMenuOpen(true)} onNavigate={navigate} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} />

      <main>
        {!isPortfolioRoute && <Hero />}
        <WorkShowcase path={path} onNavigate={navigate} />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <Analytics />
    </ThemeProvider>
  );
}
