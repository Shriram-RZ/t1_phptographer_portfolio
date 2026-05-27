'use client';

import { useEffect } from 'react';

export function useLenis() {
  useEffect(() => {
    let lenis: import('lenis').default | null = null;
    let rafId: number;

    async function init() {
      const Lenis = (await import('lenis')).default;

      lenis = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 2,
      });

      // Sync with GSAP ScrollTrigger if available
      try {
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
          lenis?.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        return; // GSAP handles the raf loop
      } catch {
        // Fallback to manual raf if GSAP not available
      }

      function raf(time: number) {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
    }

    init();

    return () => {
      lenis?.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);
}
