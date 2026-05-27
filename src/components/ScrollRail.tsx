'use client';

import { useState, useEffect } from 'react';
import { SECTIONS } from '@/lib/data';

export function ScrollRail() {
  const [active, setActive] = useState<string>('top');

  useEffect(() => {
    const ids = SECTIONS.map((s) => s.id);

    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.3;
      let cur = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      });
      setActive(cur);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        right: 18,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 70,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
      aria-label="Section navigation"
    >
      {SECTIONS.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          data-label={s.label}
          className={`scroll-rail-dot ${active === s.id ? 'active' : ''}`}
          data-cursor="hover"
          aria-label={s.label}
        />
      ))}
    </nav>
  );
}
