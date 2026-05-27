'use client';

import { useState, useEffect } from 'react';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`nav-base ${scrolled ? 'nav-scrolled' : ''}`}
      style={{ borderBottom: '1px solid transparent' }}
    >
      <div style={{ display: 'flex', gap: 28, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fg)' }}>
        <a href="#about" className="nav-link" data-cursor="hover">Index</a>
        <a href="#work" className="nav-link" data-cursor="hover">Work</a>
        <a href="#services" className="nav-link" data-cursor="hover">Services</a>
      </div>

      <a
        href="#top"
        style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14, letterSpacing: '0.02em', textAlign: 'center', lineHeight: 1 }}
        data-cursor="hover"
      >
        SHRI
        <small style={{ display: 'block', fontFamily: "'JetBrains Mono', monospace", fontWeight: 400, fontSize: 9, letterSpacing: '0.3em', color: 'var(--fg-dim)', marginTop: 3 }}>
          STUDIO · MMXXVI
        </small>
      </a>

      <div style={{ display: 'flex', gap: 28, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fg)', justifyContent: 'flex-end' }}>
        <a href="#studio" className="nav-link" data-cursor="hover">Studio</a>
        <a href="#words" className="nav-link" data-cursor="hover">Words</a>
        <a href="#contact" className="nav-link" data-cursor="hover">Contact</a>
      </div>
    </nav>
  );
}
