'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS, FILTERS } from '@/lib/data';

const SIZE_STYLES: Record<string, React.CSSProperties> = {
  'size-a': { gridColumn: 'span 7', aspectRatio: '5/6' },
  'size-b': { gridColumn: 'span 5', aspectRatio: '4/5' },
  'size-c': { gridColumn: 'span 4', aspectRatio: '3/4' },
  'size-d': { gridColumn: 'span 8', aspectRatio: '16/10' },
  'size-e': { gridColumn: 'span 6', aspectRatio: '4/5' },
};

export function Work() {
  const [filter, setFilter] = useState<string>('All');
  const sectionRef = useRef<HTMLElement>(null);

  const visible = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.cat === filter)),
    [filter]
  );

  useEffect(() => {
    async function init() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      if (!section) return;

      // Stagger-reveal project cards on scroll
      const cards = section.querySelectorAll<HTMLElement>('.proj-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
            delay: (i % 3) * 0.08,
          }
        );
      });
    }
    init();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{ padding: '80px 0 100px', borderTop: '1px solid var(--line)' }}
    >
      <div style={{ padding: '0 44px' }}>
        {/* Section header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr auto',
            gap: 24,
            alignItems: 'flex-end',
            padding: '20px 0 28px',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--fg-dim)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
            § 02 — Archive
          </div>
          <div
            className="reveal-mask"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(40px, 7vw, 96px)',
              lineHeight: '0.85',
              letterSpacing: '-0.04em',
            }}
          >
            Selected Work
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--fg-dim)', letterSpacing: '0.18em', textTransform: 'uppercase', textAlign: 'right' }}>
            Vol. 014<br />{PROJECTS.length} editions
          </div>
        </div>

        {/* Filter controls */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
            margin: '36px 0 20px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-cursor="hover"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: filter === f ? 'var(--bg)' : 'var(--fg-dim)',
                  border: '1px solid',
                  borderColor: filter === f ? 'var(--fg)' : 'var(--line)',
                  background: filter === f ? 'var(--fg)' : 'none',
                  padding: '8px 14px',
                  borderRadius: 999,
                  transition: 'all 0.25s',
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.18em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
            <span style={{ color: 'var(--accent)' }}>{String(visible.length).padStart(2, '0')}</span>
            {' / '}
            {String(PROJECTS.length).padStart(2, '0')} SHOWN
          </div>
        </div>

        {/* Project masonry grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 20,
          }}
          className="work-grid-container"
        >
          {PROJECTS.map((p, i) => {
            const isVisible = visible.some((vp) => vp.id === p.id);
            return (
              <Link
                key={p.id}
                href={`/work/${p.id}`}
                className="proj proj-card"
                data-cursor="view"
                data-label="VIEW PROJECT"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'var(--bg-2)',
                  opacity: 0,
                  display: isVisible ? 'block' : 'none',
                  textDecoration: 'none',
                  ...SIZE_STYLES[p.size],
                }}
              >
                {/* Image */}
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="proj-img"
                  loading="lazy"
                  unoptimized
                  style={{ objectFit: 'cover' }}
                />

                {/* Chromatic aberration overlay on hover */}
                <div
                  className="proj-aberration"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(255,0,0,0.03) 0%, transparent 50%, rgba(0,0,255,0.03) 100%)',
                    opacity: 0,
                    transition: 'opacity 0.4s',
                    pointerEvents: 'none',
                    zIndex: 1,
                  }}
                />

                {/* Information overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '18px 20px',
                    background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.75) 100%)',
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                >
                  {/* Top row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.22em', color: 'var(--fg)', textTransform: 'uppercase' }}>
                      № {String(i + 1).padStart(3, '0')} / {String(PROJECTS.length).padStart(3, '0')}
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.22em', color: 'var(--fg)', textTransform: 'uppercase' }}>
                      {p.cat.toUpperCase()}
                    </span>
                  </div>

                  {/* Bottom row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
                    <h3
                      className="proj-title"
                      style={{
                        fontFamily: "'Archivo Black', sans-serif",
                        fontSize: 'clamp(22px, 2.6vw, 38px)',
                        lineHeight: '0.95',
                        letterSpacing: '-0.03em',
                        color: 'var(--fg)',
                        transition: 'transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1)',
                      }}
                    >
                      {p.title}
                    </h3>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.2em', color: 'var(--fg)', textTransform: 'uppercase', textAlign: 'right', opacity: 0.85 }}>
                      {p.loc.toUpperCase()}<br />
                      {p.cam}<br />
                      {p.year}
                    </div>
                  </div>
                </div>

                {/* Hover border accent */}
                <div
                  className="proj-border-accent"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    border: '1px solid transparent',
                    transition: 'border-color 0.4s',
                    pointerEvents: 'none',
                    zIndex: 3,
                  }}
                />
              </Link>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .work-grid-container { grid-template-columns: repeat(6, 1fr) !important; }
          .proj { grid-column: span 6 !important; aspect-ratio: 4/5 !important; }
        }
        .proj:hover .proj-aberration { opacity: 1; }
        .proj:hover .proj-border-accent { border-color: var(--fg-faint) !important; }
        .proj:hover .proj-title { transform: translateY(-3px); }
      `}</style>
    </section>
  );
}
