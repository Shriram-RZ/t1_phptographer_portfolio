'use client';

import { useEffect } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { useLenis } from '@/hooks/useLenis';
import { Cursor } from './Cursor';
import { Loader } from './Loader';
import { Nav } from './Nav';
import { ScrollRail } from './ScrollRail';

function GsapInit() {
  useEffect(() => {
    async function init() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      // Section heading animations
      const headings = document.querySelectorAll<HTMLElement>('.gsap-heading');
      headings.forEach((el) => {
        import('split-type').then(({ default: SplitType }) => {
          const split = new SplitType(el, { types: 'lines' });
          if (!split.lines?.length) return;

          split.lines.forEach((line) => {
            const wrapper = document.createElement('div');
            wrapper.style.overflow = 'hidden';
            wrapper.style.display = 'block';
            line.parentNode?.insertBefore(wrapper, line);
            wrapper.appendChild(line);
          });

          gsap.fromTo(
            split.lines,
            { y: '100%', opacity: 0 },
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
      });

      // Staggered card reveals
      const cardGroups = document.querySelectorAll<HTMLElement>('.gsap-cards');
      cardGroups.forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>(':scope > *');
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Parallax images
      const parallax = document.querySelectorAll<HTMLElement>('.gsap-parallax');
      parallax.forEach((el) => {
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
              scrub: 1.8,
            },
          }
        );
      });
    }

    init();
  }, []);

  return null;
}

export function ClientShell() {
  useReveal();
  useLenis();

  return (
    <>
      <GsapInit />
      <Loader />
      <Cursor />
      <Nav />
      <ScrollRail />
    </>
  );
}
