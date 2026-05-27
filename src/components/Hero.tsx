'use client';

import { useEffect, useRef } from 'react';

export function Hero() {
  const titleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    async function init() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const el = titleRef.current;
      if (!el) return;

      // Entrance animation
      const tl = gsap.timeline({ delay: 1.6 });
      tl.fromTo(
        el,
        { opacity: 0, scale: 0.88, filter: 'blur(8px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.6, ease: 'power3.out' }
      );

      // Fade-in floating tags
      const floats = document.querySelectorAll('.hero-float-tag');
      tl.fromTo(
        floats,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power2.out' },
        '-=1'
      );

      // Fade-in bottom row
      const bottomEls = document.querySelectorAll('.hero-bottom-el');
      tl.fromTo(
        bottomEls,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: 'power2.out' },
        '-=0.8'
      );

      // Expand horizontal lines
      const lines = document.querySelectorAll('.hero-divider');
      tl.fromTo(
        lines,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, stagger: 0.1, duration: 1, ease: 'power3.inOut' },
        '-=0.9'
      );

      // Scroll-driven compression
      ScrollTrigger.create({
        trigger: '#top',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (el) {
            gsap.set(el, {
              scale: 1 - p * 0.07,
              y: -p * 22,
              filter: `blur(${p * 2}px)`,
            });
          }
        },
      });
    }

    init();
  }, []);

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 90,
        paddingBottom: 28,
        overflow: 'hidden',
      }}
    >
      {/* SVG distortion filters */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="displace">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves={2} seed={7} result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale={6} />
        </filter>
        <filter id="displace-hot">
          <feTurbulence type="fractalNoise" baseFrequency="0.022 0.04" numOctaves={2} seed={11} result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale={22} />
        </filter>
      </svg>

      {/* Column grid overlay */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Floating corner metadata */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[
          { style: { top: 140, left: 44 }, label: 'SHRI / STUDIO', val: 'MMXXVI' },
          { style: { top: 140, right: 44, textAlign: 'right' as const }, label: 'BASED IN', val: 'LONDON · NYC' },
          { style: { bottom: 120, left: 44 }, label: 'ARCHIVE', val: '82 PROJECTS' },
          { style: { bottom: 120, right: 44, textAlign: 'right' as const }, label: 'CLIENTS', val: '42 — SINCE 2018' },
        ].map((t, i) => (
          <div
            key={i}
            className="hero-float-tag"
            style={{
              position: 'absolute',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--fg-dim)',
              opacity: 0,
              ...t.style,
            }}
          >
            {t.label}
            <span style={{ color: 'var(--fg)', fontSize: 14, letterSpacing: 0, display: 'block', marginTop: 4 }}>
              {t.val}
            </span>
          </div>
        ))}
      </div>

      {/* Giant SHRI title */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 0',
        }}
      >
        <h1 style={{ position: 'relative', lineHeight: 0 }}>
          <span
            ref={titleRef}
            style={{
              display: 'inline-block',
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(120px, 26vw, 420px)',
              lineHeight: '0.78',
              letterSpacing: '-0.06em',
              color: 'var(--fg)',
              transform: 'scaleY(1.18) scaleX(0.92)',
              transformOrigin: 'center',
              filter: 'url(#displace)',
              transition: 'filter 0.6s',
              opacity: 0,
              cursor: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = 'url(#displace-hot)')}
            onMouseLeave={(e) => (e.currentTarget.style.filter = 'url(#displace)')}
          >
            SHRI
          </span>
          {/* Ghost offset duplicate */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'transparent',
              WebkitTextStroke: '1px var(--fg-faint)',
              transform: 'translate(8px, 6px)',
              zIndex: -1,
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(120px, 26vw, 420px)',
              lineHeight: '0.78',
              letterSpacing: '-0.06em',
              pointerEvents: 'none',
            }}
          >
            <span style={{ display: 'inline-block', transform: 'scaleY(1.18) scaleX(0.92)', transformOrigin: 'center' }}>
              SHRI
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom content */}
      <div style={{ padding: '0 44px' }}>
        {/* Tagline row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            paddingBottom: 8,
          }}
        >
          <div className="hero-bottom-el" style={{ opacity: 0, maxWidth: 520 }}>
            {/* Availability pill */}
            <div
              className="hero-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 14px',
                border: '1px solid var(--line-2)',
                borderRadius: 999,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--fg)',
                marginBottom: 12,
              }}
            >
              <span className="live-dot" aria-hidden="true" />
              AVAILABLE Q3 / 2026
            </div>
            <div
              style={{
                fontFamily: "'Bricolage Grotesque', 'Archivo Black', sans-serif",
                fontSize: 'clamp(22px, 3vw, 36px)',
                fontWeight: 300,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
              }}
            >
              Cinematic visual storyteller —<br />
              <span style={{ color: 'var(--fg-dim)' }}>fashion, portrait, editorial &amp; experimental.</span>
            </div>
          </div>

          <div
            className="hero-bottom-el"
            style={{
              opacity: 0,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.2em',
              color: 'var(--fg-dim)',
              textTransform: 'uppercase',
              textAlign: 'right',
            }}
          >
            <div>SCROLL TO ENTER</div>
            <div style={{ marginTop: 8, color: 'var(--fg)', fontSize: 16 }}>↓</div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="hero-divider"
          style={{
            height: 1,
            background: 'var(--line)',
            width: '100%',
            transformOrigin: 'left',
          }}
          aria-hidden="true"
        />

        {/* Meta row */}
        <div
          className="hero-bottom-el"
          style={{
            opacity: 0,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 24,
            padding: '18px 0',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--fg-dim)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--fg)', fontWeight: 400 }}>WHAT</strong> · CINEMATIC PHOTOGRAPHY STUDIO
          </div>
          <div style={{ textAlign: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--fg)' }}>
              <span className="live-dot" aria-hidden="true" />
              LIVE — CURRENTLY SHOOTING IN OAXACA
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <strong style={{ color: 'var(--fg)', fontWeight: 400 }}>YEAR</strong> · MMXXVI · ISSUE 014
          </div>
        </div>
      </div>
    </section>
  );
}
