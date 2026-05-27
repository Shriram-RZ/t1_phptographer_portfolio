'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/lib/data';

type Project = typeof PROJECTS[number];

// Generate complementary image seeds for the gallery
function getGalleryImages(project: Project) {
  return [
    project.img,
    `https://picsum.photos/seed/${project.id}-b/1200/1600?grayscale`,
    `https://picsum.photos/seed/${project.id}-c/1400/900?grayscale`,
    `https://picsum.photos/seed/${project.id}-d/900/1200?grayscale`,
    `https://picsum.photos/seed/${project.id}-e/1600/1200?grayscale`,
    `https://picsum.photos/seed/${project.id}-f/1000/1400?grayscale`,
  ];
}

export function ProjectDetail({ project }: { project: Project }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const images = getGalleryImages(project);
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];

  useEffect(() => {
    async function init() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      // Hero entrance
      const hero = heroRef.current;
      if (!hero) return;

      gsap.fromTo(
        hero.querySelector('.project-hero-img'),
        { scale: 1.08 },
        { scale: 1, duration: 1.8, ease: 'power2.out' }
      );

      gsap.fromTo(
        hero.querySelector('.project-title-wrap'),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, delay: 0.4, ease: 'power3.out' }
      );

      // Gallery image reveals
      const galleryImgs = document.querySelectorAll('.gallery-item');
      galleryImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(0 0 100% 0)', opacity: 0.6 },
          {
            clipPath: 'inset(0 0 0% 0)',
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }
    init();
  }, []);

  return (
    <>
      {/* Atmosphere */}
      <div className="grain" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      {/* Back nav */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 44px',
          background: 'rgba(5,5,5,0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <Link
          href="/"
          data-cursor="hover"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--fg-dim)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          ← BACK TO ARCHIVE
        </Link>
        <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14 }}>SHRI</div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.18em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
          {String(idx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
        </div>
      </nav>

      <main style={{ paddingTop: 0 }}>
        {/* Fullscreen hero */}
        <div
          ref={heroRef}
          style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#080808' }}
        >
          <Image
            src={images[0]}
            alt={project.title}
            fill
            priority
            unoptimized
            className="project-hero-img"
            style={{ objectFit: 'cover', filter: 'grayscale(1) contrast(1.05)', transform: 'scale(1.08)' }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(5,5,5,0.4) 0%, transparent 30%, transparent 60%, rgba(5,5,5,0.85) 100%)',
            }}
          />

          {/* Hero content */}
          <div
            className="project-title-wrap"
            style={{
              position: 'absolute',
              bottom: 60,
              left: 44,
              right: 44,
              opacity: 0,
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 16, display: 'flex', gap: 24 }}>
              <span>{project.cat.toUpperCase()}</span>
              <span>·</span>
              <span>{project.year}</span>
              <span>·</span>
              <span>{project.loc.toUpperCase()}</span>
            </div>
            <h1 style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(60px, 12vw, 180px)',
              lineHeight: '0.85',
              letterSpacing: '-0.05em',
              color: 'var(--fg)',
              marginBottom: 24,
            }}>
              {project.title}
            </h1>
            <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.22em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
                {project.cam}
              </div>
              <div style={{ flex: 1, height: 1, background: 'var(--line)' }} aria-hidden="true" />
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.22em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
                SCROLL TO EXPLORE ↓
              </div>
            </div>
          </div>
        </div>

        {/* Editorial info strip */}
        <div style={{ padding: '60px 44px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, borderBottom: '1px solid var(--line)' }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 20 }}>
              — Project Notes
            </div>
            <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 300, fontSize: 'clamp(18px, 2.5vw, 28px)', lineHeight: 1.45, letterSpacing: '-0.01em', color: 'var(--fg)' }}>
              A study in contrast and restraint. Shot across three days in {project.loc}, this series explores the tension between stillness and motion, shadow and revelation.
            </p>
            <p style={{ fontFamily: "'Inter Tight', system-ui, sans-serif", fontSize: 14, lineHeight: 1.6, color: 'var(--fg-dim)', marginTop: 20 }}>
              The brief called for something architectural — surfaces that hold light like they hold secrets. Every frame was composed in the viewfinder, no significant cropping in post.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 20 }}>
              — Technical
            </div>
            {[
              { k: 'Camera', v: project.cam },
              { k: 'Location', v: project.loc },
              { k: 'Year', v: project.year },
              { k: 'Category', v: project.cat },
              { k: 'Frames shot', v: '340+' },
              { k: 'Final edit', v: '14 frames' },
            ].map((row) => (
              <div
                key={row.k}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--line)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: '0.14em',
                }}
              >
                <span style={{ color: 'var(--fg-dim)', textTransform: 'uppercase' }}>{row.k}</span>
                <span style={{ color: 'var(--fg)' }}>{row.v}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 20 }}>
              — Mood
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Monochrome', 'Architectural', 'Restrained', 'Cinematic', 'Documentary'].map((tag) => (
                <div
                  key={tag}
                  style={{
                    padding: '8px 14px',
                    border: '1px solid var(--line)',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    letterSpacing: '0.18em',
                    color: 'var(--fg-dim)',
                    textTransform: 'uppercase',
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Masonry gallery */}
        <div style={{ padding: '80px 44px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 40 }}>
            — Full Series ({images.length} frames selected)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
            {images.map((src, i) => {
              const spans = [7, 5, 4, 8, 6, 6];
              const ratios = ['3/4', '4/5', '4/5', '16/9', '4/5', '3/4'];
              return (
                <div
                  key={i}
                  className="gallery-item"
                  style={{
                    gridColumn: `span ${spans[i]}`,
                    aspectRatio: ratios[i],
                    position: 'relative',
                    overflow: 'hidden',
                    background: '#0a0a0a',
                    clipPath: 'inset(0 0 100% 0)',
                  }}
                >
                  <Image
                    src={src}
                    alt={`${project.title} — frame ${i + 1}`}
                    fill
                    loading="lazy"
                    unoptimized
                    style={{ objectFit: 'cover', filter: 'grayscale(1) contrast(1.02)' }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      bottom: 12,
                      right: 14,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      letterSpacing: '0.22em',
                      color: 'rgba(239,236,230,0.5)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BTS / process notes */}
        <div style={{ padding: '0 44px 100px', borderTop: '1px solid var(--line)', paddingTop: 80 }}>
          <div style={{ maxWidth: 720 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 24 }}>
              — Behind the Frame
            </div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 'clamp(36px, 6vw, 80px)', lineHeight: '0.9', letterSpacing: '-0.04em', color: 'var(--fg)', marginBottom: 32 }}>
              THE PROCESS.
            </h2>
            <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 300, fontSize: 'clamp(16px, 2vw, 22px)', lineHeight: 1.55, color: 'var(--fg-dim)', marginBottom: 24 }}>
              We scouted the location three weeks before. The light shifts dramatically in the final hour before sunset — that is what we were there for. No artificial lighting on this series; everything is available light, sometimes pushed to its limits.
            </p>
            <p style={{ fontFamily: "'Inter Tight', system-ui, sans-serif", fontSize: 15, lineHeight: 1.65, color: 'var(--fg-dim)' }}>
              Post-processing was minimal by design. The tones were established in camera, the contrast was the moment itself. Edited tethered in Capture One 23, graded over two sessions with the creative director present.
            </p>
          </div>
        </div>

        {/* Project navigation */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid var(--line)' }}>
          <Link
            href={`/work/${prevProject.id}`}
            data-cursor="hover"
            style={{
              padding: '48px 44px',
              borderRight: '1px solid var(--line)',
              display: 'block',
              transition: 'background 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '')}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 16 }}>
              ← Previous
            </div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 'clamp(24px, 4vw, 52px)', lineHeight: '0.9', letterSpacing: '-0.04em', color: 'var(--fg)' }}>
              {prevProject.title}
            </div>
          </Link>
          <Link
            href={`/work/${nextProject.id}`}
            data-cursor="hover"
            style={{
              padding: '48px 44px',
              textAlign: 'right',
              display: 'block',
              transition: 'background 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-2)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '')}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.3em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 16 }}>
              Next →
            </div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 'clamp(24px, 4vw, 52px)', lineHeight: '0.9', letterSpacing: '-0.04em', color: 'var(--fg)' }}>
              {nextProject.title}
            </div>
          </Link>
        </div>
      </main>
    </>
  );
}
