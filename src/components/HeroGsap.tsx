'use client';

import { useEffect, useRef } from 'react';

export function HeroGsap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    async function init() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const container = containerRef.current;
      if (!container) return;

      const tl = gsap.timeline({ delay: 1.8 });

      // Title entrance
      const title = container.querySelector('.hero-main-title');
      const ghost = container.querySelector('.hero-ghost-title');
      const floats = container.querySelectorAll('.hero-float-tag');
      const pill = container.querySelector('.hero-pill');
      const tagline = container.querySelector('.hero-tagline-text');
      const metaRow = container.querySelector('.hero-meta-row');
      const lines = container.querySelectorAll('.hero-divider-line');

      if (title) {
        tl.fromTo(
          title,
          { opacity: 0, scale: 0.88, filter: 'blur(8px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.6, ease: 'power3.out' },
          0
        );
      }

      if (ghost) {
        tl.fromTo(
          ghost,
          { opacity: 0, x: 0, y: 0 },
          { opacity: 1, x: 8, y: 6, duration: 1.4, ease: 'power2.out' },
          0.2
        );
      }

      if (floats.length) {
        tl.fromTo(
          floats,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power2.out' },
          0.6
        );
      }

      if (pill) {
        tl.fromTo(
          pill,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          0.9
        );
      }

      if (tagline) {
        tl.fromTo(
          tagline,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          1.0
        );
      }

      if (lines.length) {
        tl.fromTo(
          lines,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1, stagger: 0.15, ease: 'power3.inOut' },
          1.1
        );
      }

      if (metaRow) {
        tl.fromTo(
          metaRow,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          1.2
        );
      }

      // Scroll-driven hero compression
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (title) {
            gsap.set(title, {
              scale: 1 - p * 0.07,
              y: -p * 25,
              filter: `blur(${p * 3}px)`,
            });
          }
        },
      });
    }

    init();
  }, []);

  return <div ref={containerRef} style={{ display: 'contents' }} />;
}
