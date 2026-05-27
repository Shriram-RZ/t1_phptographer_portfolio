'use client';

import { useRef, useEffect, Suspense, lazy } from 'react';
const AmbientCanvas = lazy(() => import('./AmbientCanvas').then(m => ({ default: m.AmbientCanvas })));

export function Contact() {
  const lightRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const sec = document.getElementById('contact');
    if (!sec) return;

    const onMove = (e: MouseEvent) => {
      if (lightRef.current) {
        lightRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
      }
      if (ctaRef.current) {
        const r = ctaRef.current.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const d = Math.hypot(dx, dy);
        const pull = d < 220 ? (1 - d / 220) * 30 : 0;
        const ang = Math.atan2(dy, dx);
        ctaRef.current.style.transform = `translate(${Math.cos(ang) * pull}px, ${Math.sin(ang) * pull}px)`;
      }
    };

    sec.addEventListener('mousemove', onMove, { passive: true });
    return () => sec.removeEventListener('mousemove', onMove);
  }, []);

  const email = 'studio@shri.photo';

  return (
    <section
      id="contact"
      style={{ position: 'relative', padding: '120px 0 80px', borderTop: '1px solid var(--line)', overflow: 'hidden' }}
    >
      {/* Animated grid */}
      <div className="contact-grid" aria-hidden="true" />

      {/* Three.js ambient particles */}
      <Suspense fallback={null}>
        <AmbientCanvas />
      </Suspense>

      {/* Mouse-following red light */}
      <div
        ref={lightRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,45,45,0.18), transparent 60%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
          transition: 'transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1)',
          top: 0,
          left: 0,
        }}
      />

      <div style={{ position: 'relative', textAlign: 'center', padding: '0 44px' }}>
        {/* Eyebrow */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.3em',
            color: 'var(--fg-dim)',
            textTransform: 'uppercase',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
          }}
          className="eyebrow-line"
        >
          § 06 — Contact
        </div>

        {/* Giant headline */}
        <h2 style={{ margin: '36px 0 12px' }}>
          <span
            className="reveal-mask"
            style={{
              display: 'block',
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(80px, 18vw, 260px)',
              lineHeight: '0.82',
              letterSpacing: '-0.06em',
              color: 'var(--fg)',
            }}
          >
            LET&apos;S
          </span>
          <span
            className="reveal-mask"
            style={{
              display: 'block',
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(80px, 18vw, 260px)',
              lineHeight: '0.82',
              letterSpacing: '-0.06em',
              color: 'transparent',
              WebkitTextStroke: '1px var(--fg)',
            }}
          >
            CREATE.
          </span>
        </h2>

        {/* Subtext */}
        <p
          className="reveal"
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(18px, 2.2vw, 26px)',
            color: 'var(--fg-dim)',
            maxWidth: 640,
            margin: '0 auto',
            letterSpacing: '-0.01em',
          }}
        >
          Currently taking on three editorial &amp; campaign engagements for Q3 / Q4 2026. Reach out with a brief or simply a feeling.
        </p>

        {/* Magnetic CTA */}
        <div style={{ margin: '60px 0', display: 'flex', justifyContent: 'center' }}>
          <a
            ref={ctaRef}
            href={`mailto:${email}`}
            data-cursor="view"
            data-label="WRITE"
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              width: 240,
              height: 240,
              border: '1px solid var(--fg)',
              borderRadius: '50%',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--fg)',
              transition: 'transform 0.3s, background 0.3s, color 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--fg)';
              e.currentTarget.style.color = 'var(--bg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '';
              e.currentTarget.style.color = 'var(--fg)';
            }}
          >
            START A PROJECT
            <span className="cta-outer" aria-hidden="true" />
          </a>
        </div>

        {/* Email */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 'clamp(18px, 2.2vw, 26px)',
            fontWeight: 300,
          }}
        >
          <span>WRITE TO</span>
          <span style={{ color: 'var(--accent)' }}>·</span>
          <a
            href={`mailto:${email}`}
            style={{ borderBottom: '1px solid var(--fg)' }}
            data-cursor="hover"
          >
            {email}
          </a>
        </div>

        {/* Social links */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 36, marginTop: 46, flexWrap: 'wrap' }}>
          {['Instagram', 'Are.na', 'Index', 'Print Shop', 'Newsletter'].map((s) => (
            <a
              key={s}
              href="#"
              data-cursor="hover"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: '0.22em',
                color: 'var(--fg-dim)',
                textTransform: 'uppercase',
                borderBottom: '1px solid transparent',
                paddingBottom: 4,
                transition: 'color 0.25s, border-color 0.25s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--fg)';
                e.currentTarget.style.borderBottomColor = 'var(--fg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--fg-dim)';
                e.currentTarget.style.borderBottomColor = 'transparent';
              }}
            >
              {s} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
