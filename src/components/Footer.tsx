'use client';

import { useState, useEffect } from 'react';

export function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const upd = () => {
      const d = new Date();
      const fmt = (tz: string) =>
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: tz,
          hour12: false,
        }).format(d);
      setTime(`LDN ${fmt('Europe/London')} · NYC ${fmt('America/New_York')} · TOK ${fmt('Asia/Tokyo')}`);
    };
    upd();
    const id = setInterval(upd, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      style={{
        padding: '40px 0 28px',
        borderTop: '1px solid var(--line)',
      }}
    >
      <div style={{ padding: '0 44px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'var(--fg-dim)',
            textTransform: 'uppercase',
          }}
        >
          <div>© SHRI STUDIO · MMXXVI</div>
          <div aria-live="polite">{time}</div>
          <div>BUILT WITH INTENT · ISSUE 014</div>
        </div>
        <div className="footer-big" aria-hidden="true">SHRI · STUDIO</div>
      </div>
    </footer>
  );
}
