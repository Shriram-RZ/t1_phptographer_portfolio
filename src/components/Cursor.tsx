'use client';

import { useEffect, useRef } from 'react';

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const lblRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rx = window.innerWidth / 2;
    let ry = window.innerHeight / 2;
    let dx = rx, dy = ry;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      dx = e.clientX;
      dy = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dx}px,${dy}px) translate(-50%,-50%)`;
      }
      if (lblRef.current) {
        lblRef.current.style.transform = `translate(${dx + 14}px,${dy - 14}px)`;
      }
    };

    const loop = () => {
      rx += (dx - rx) * 0.18;
      ry += (dy - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    const onOver = (e: MouseEvent) => {
      const tgt = (e.target as Element)?.closest<HTMLElement>('[data-cursor]');
      if (!ringRef.current) return;
      if (tgt) {
        const mode = tgt.dataset.cursor;
        ringRef.current.classList.toggle('is-hover', mode === 'hover');
        ringRef.current.classList.toggle('is-view', mode === 'view');
        if (mode === 'view' && lblRef.current) {
          lblRef.current.textContent = tgt.dataset.label || 'VIEW';
          lblRef.current.classList.add('show');
        } else if (lblRef.current) {
          lblRef.current.classList.remove('show');
        }
      } else {
        ringRef.current.classList.remove('is-hover', 'is-view');
        if (lblRef.current) lblRef.current.classList.remove('show');
      }
    };

    document.addEventListener('mouseover', onOver);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={lblRef} className="cursor-label" aria-hidden="true" />
    </>
  );
}
