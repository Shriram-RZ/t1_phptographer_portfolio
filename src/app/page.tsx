import { Suspense } from 'react';
import { ClientShell } from '@/components/ClientShell';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { About } from '@/components/About';
import { Work } from '@/components/Work';
import { Services } from '@/components/Services';
import { Testimonials } from '@/components/Testimonials';
import { Gear } from '@/components/Gear';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Client-side chrome: cursor, loader, nav, scroll rail, smooth scroll, reveal */}
      <ClientShell />

      {/* Atmosphere layers */}
      <div className="grain" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      {/* Sidebar rotated labels */}
      <div className="chrome-left" aria-hidden="true">SHRI · STUDIO — ARCHIVE VOL. 014</div>
      <div className="chrome-right" aria-hidden="true">EST. 2018 · LDN / NYC / WORLD</div>

      {/* Main content */}
      <main>
        <Hero />
        <Marquee />
        <About />
        <Suspense>
          <Work />
        </Suspense>
        <Services />
        <Testimonials />
        <Gear />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
