'use client';

import { useEffect, RefObject } from 'react';

export function useGsapReveal(containerRef?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let gsap: typeof import('gsap').gsap;
    let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
    let SplitType: typeof import('split-type').default;

    async function init() {
      const gsapMod = await import('gsap');
      const STMod = await import('gsap/ScrollTrigger');
      const STMod2 = await import('split-type');
      gsap = gsapMod.gsap;
      ScrollTrigger = STMod.ScrollTrigger;
      SplitType = STMod2.default;

      gsap.registerPlugin(ScrollTrigger);

      const root = containerRef?.current ?? document;

      // Animate section headings with SplitType
      const headings = (root as Element).querySelectorAll<HTMLElement>('.gsap-heading');
      headings.forEach((el) => {
        const split = new SplitType(el, { types: 'lines,words' });
        if (!split.lines) return;
        gsap.fromTo(
          split.lines,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Fade in elements
      const fades = (root as Element).querySelectorAll<HTMLElement>('.gsap-fade');
      fades.forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: i * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Image parallax
      const parallaxImgs = (root as Element).querySelectorAll<HTMLElement>('.gsap-parallax');
      parallaxImgs.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 0 },
          {
            y: -60,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );
      });

      // Horizontal lines that expand
      const lines = (root as Element).querySelectorAll<HTMLElement>('.gsap-line');
      lines.forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }

    init();

    return () => {
      ScrollTrigger?.getAll().forEach((t) => t.kill());
    };
  }, [containerRef]);
}
