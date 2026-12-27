import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = document.querySelector('.nav')?.offsetHeight ?? 80;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 24, behavior: 'smooth' });
}

const links = [
  { id: 'reels', label: 'Reels' },
  { id: 'events', label: 'Photos' },
];

export default function Nav({ onMenuOpen, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">

        <a
          href="#"
          className="nav-logo"
          onClick={e => { e.preventDefault(); onNavigate('/'); }}
        >
          <span className="nav-logo-name">Khaled Mohsen</span>
        </a>

        <div className="nav-links">
          {links.map(({ id, label }) => (
            <button key={id} className="nav-link" onClick={() => onNavigate(id === 'reels' ? '/reels' : '/photos')}>{label}</button>
          ))}

          {/* Theme toggle — desktop */}
          <ThemeToggle />

          <button className="nav-link nav-link--cta" onClick={() => document.getElementById('contact') ? scrollTo('contact') : onNavigate('/')}>
            Contact
          </button>
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="nav-mobile-actions">
          <ThemeToggle compact />
          <button className="nav-toggle" onClick={onMenuOpen} aria-label="Open menu">
            <span /><span />
          </button>
        </div>

      </div>
    </nav>
  );
}
