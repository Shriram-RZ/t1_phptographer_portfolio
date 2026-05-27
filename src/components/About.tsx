'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';

export function About() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const portrait = portraitRef.current;
    if (!portrait) return;

    // Cursor parallax on portrait
    const onMove = (e: MouseEvent) => {
      const rect = portrait.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      portrait.style.transform = `translate(${dx * 10}px, ${dy * 10}px)`;
    };
    document.addEventListener('mousemove', onMove, { passive: true });

    // GSAP scroll animations
    async function initGsap() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      if (!section) return;

      // Portrait reveal with clip-path masking
      gsap.fromTo(
        portrait,
        { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.6 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: portrait,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Bio text line-by-line reveal
      const bioLines = section.querySelectorAll('.bio-line');
      gsap.fromTo(
        bioLines,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-bio-block',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Stats counter animation
      const stats = section.querySelectorAll<HTMLElement>('.about-stat-val');
      stats.forEach((el) => {
        const target = parseInt(el.textContent || '0', 10);
        const proxy = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              proxy,
              { val: 0 },
              {
                val: target,
                duration: 1.5,
                ease: 'power2.out',
                onUpdate() {
                  el.textContent = String(Math.round(proxy.val)).padStart(2, '0');
                },
              }
            );
          },
        });
      });
    }

    initGsap();
    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ position: 'relative', padding: '120px 0' }}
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
            § 01 — Studio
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
            Who is Shri?
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--fg-dim)', letterSpacing: '0.18em', textTransform: 'uppercase', textAlign: 'right' }}>
            London · New York<br />Est. 2018
          </div>
        </div>

        {/* Three-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr 1.1fr',
            gap: 48,
            alignItems: 'start',
            marginTop: 60,
          }}
          className="about-grid-cols"
        >
          {/* Left: oversized typography */}
          <div>
            <div
              className="reveal"
              style={{
                fontFamily: "'Archivo Black', sans-serif",
                fontSize: 'clamp(60px, 9vw, 140px)',
                lineHeight: '0.82',
                letterSpacing: '-0.05em',
              }}
            >
              A QUIET<br />
              <span style={{ display: 'block', color: 'transparent', WebkitTextStroke: '1px var(--fg)' }}>EYE FOR</span><br />
              LOUD<br />
              <span style={{ color: 'var(--accent)' }}>·</span> WORLDS.
            </div>

            {/* Floating label */}
            <div
              className="reveal"
              style={{
                marginTop: 48,
                padding: '16px 0',
                borderTop: '1px solid var(--line)',
              }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 10 }}>
                — Philosophy
              </div>
              <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 300, fontSize: 17, lineHeight: 1.5, color: 'var(--fg-dim)', letterSpacing: '-0.01em' }}>
                "Restraint is the discipline. The moment is everything."
              </p>
            </div>
          </div>

          {/* Center: Portrait */}
          <div
            ref={portraitRef}
            data-cursor="view"
            data-label="PORTRAIT 01"
            style={{
              position: 'relative',
              aspectRatio: '3/4',
              background: '#111',
              overflow: 'hidden',
              transition: 'transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1)',
              clipPath: 'inset(100% 0% 0% 0%)',
            }}
          >
            <Image
              src="https://picsum.photos/seed/shri-portrait/900/1200?grayscale"
              alt="Portrait of SHRI, cinematic photographer"
              fill
              className="about-portrait-img"
              loading="lazy"
              unoptimized
              style={{ objectFit: 'cover', filter: 'grayscale(1) contrast(1.05)' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.75))',
                pointerEvents: 'none',
              }}
            />
            {/* Portrait metadata */}
            <div style={{ position: 'absolute', left: 14, bottom: 14, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.2em', color: 'var(--fg)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="live-dot" aria-hidden="true" />
              SHRI · STUDIO · MMXXVI
            </div>
            <div style={{ position: 'absolute', right: 14, top: 14, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.2em', color: 'var(--fg-dim)' }}>
              PORTRAIT · 014
            </div>

            {/* Film strip aesthetic bottom bar */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, var(--accent) 0%, transparent 100%)' }} aria-hidden="true" />
          </div>

          {/* Right: Bio + stats + publications */}
          <div className="about-bio-block">
            <p className="bio-line" style={{ fontFamily: "'Inter Tight', system-ui, sans-serif", fontSize: 15, lineHeight: 1.6, color: 'var(--fg)', marginBottom: 18 }}>
              Shri is an Indian-British photographer working between London and New York. Her work sits at the intersection of fashion editorial and quiet documentary — building cinematic worlds that feel both inevitable and entirely her own.
            </p>
            <p className="bio-line" style={{ fontFamily: "'Inter Tight', system-ui, sans-serif", fontSize: 14, lineHeight: 1.6, color: 'var(--fg-dim)', marginBottom: 18 }}>
              Trained at the Royal College of Art and the New York Studio Program, Shri has spent the last decade developing a singular visual language: monochrome, architectural, restrained — with an uncanny eye for the moment just before composure breaks.
            </p>

            {/* Stats grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 18,
                marginTop: 28,
                paddingTop: 24,
                borderTop: '1px solid var(--line)',
              }}
            >
              {[
                { label: 'Years practicing', val: '09' },
                { label: 'Cities shot in', val: '27' },
                { label: 'Cover features', val: '14' },
                { label: 'Solo exhibitions', val: '03' },
              ].map((s) => (
                <div key={s.label} className="bio-line">
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
                    {s.label}
                  </div>
                  <div
                    className="about-stat-val"
                    style={{
                      color: 'var(--fg)',
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontWeight: 600,
                      fontSize: 36,
                      letterSpacing: '-0.03em',
                      marginTop: 6,
                    }}
                  >
                    {s.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Publications timeline */}
            <div style={{ marginTop: 30 }}>
              {[
                { year: '2026', text: 'Published — Obsidian Magazine, Issue 22' },
                { year: '2025', text: 'ICP Infinity Award — Emerging Photographer' },
                { year: '2024', text: 'Maison Halo SS25 — Lead Campaign' },
                { year: '2024', text: 'Solo — Foam Amsterdam, "Liminal"' },
                { year: '2023', text: 'British Journal of Photography — Ones to Watch' },
              ].map((p, i) => (
                <div
                  key={i}
                  className="bio-line"
                  style={{
                    display: 'flex',
                    gap: 16,
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: '1px dashed var(--line-2)',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--fg-dim)',
                  }}
                >
                  <strong style={{ color: 'var(--fg)', fontWeight: 400, minWidth: 40 }}>{p.year}</strong>
                  <span style={{ width: 1, height: 12, background: 'var(--line-2)', flexShrink: 0 }} aria-hidden="true" />
                  <span>{p.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid-cols { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
