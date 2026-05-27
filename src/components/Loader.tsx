'use client';

import { useState, useEffect } from 'react';

export function Loader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n += Math.max(1, Math.round(Math.random() * 9));
      if (n >= 100) {
        n = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 380);
      }
      setCount(n);
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`loader ${done ? 'is-done' : ''}`} role="status" aria-label="Loading">
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          letterSpacing: '0.25em',
          color: 'var(--fg-dim)',
          textTransform: 'uppercase',
        }}
      >
        SHRI · STUDIO · MMXXVI
      </div>

      <div
        style={{
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: 'clamp(80px, 18vw, 260px)',
          lineHeight: '0.85',
          letterSpacing: '-0.05em',
          color: 'var(--fg)',
        }}
      >
        SHRI<span className="blink" aria-hidden="true" />
      </div>

      <div className="loader-bar">
        <div className="loader-bar-fill" style={{ width: `${count}%` }} />
      </div>

      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          letterSpacing: '0.25em',
          color: 'var(--fg-dim)',
          textTransform: 'uppercase',
        }}
      >
        LOADING ARCHIVE — {String(count).padStart(3, '0')}%
      </div>
    </div>
  );
}
