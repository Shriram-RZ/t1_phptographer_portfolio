import Image from 'next/image';
import { TESTIMONIALS } from '@/lib/data';

export function Testimonials() {
  return (
    <section
      id="words"
      style={{
        padding: '100px 0',
        borderTop: '1px solid var(--line)',
        background: 'linear-gradient(180deg, var(--bg) 0%, #08080a 100%)',
      }}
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
            § 04 — Words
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
            In Print
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--fg-dim)', letterSpacing: '0.18em', textTransform: 'uppercase', textAlign: 'right' }}>
            Editors · Directors<br />Founders
          </div>
        </div>

        {/* Testimonial grid */}
        <div
          className="stagger test-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
            marginTop: 46,
          }}
        >
          {TESTIMONIALS.map((t) => (
            <article key={t.n} className="test-card">
              <div
                style={{
                  fontFamily: "'Archivo Black', sans-serif",
                  fontSize: 64,
                  color: 'var(--accent)',
                  lineHeight: '0.5',
                  height: 30,
                }}
                aria-hidden="true"
              >
                &ldquo;
              </div>
              <p style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 18,
                fontWeight: 300,
                lineHeight: 1.4,
                letterSpacing: '-0.01em',
                color: 'var(--fg)',
              }}>
                {t.q}
              </p>
              <div
                style={{
                  display: 'flex',
                  gap: 14,
                  alignItems: 'center',
                  marginTop: 'auto',
                  paddingTop: 18,
                  borderTop: '1px solid var(--line)',
                }}
              >
                <Image
                  src={t.img}
                  alt={t.n}
                  width={44}
                  height={44}
                  style={{ borderRadius: '50%', objectFit: 'cover', filter: 'grayscale(1)', width: 44, height: 44 }}
                  unoptimized
                />
                <div>
                  <div style={{ fontFamily: "'Inter Tight', system-ui, sans-serif", fontSize: 14, color: 'var(--fg)' }}>{t.n}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginTop: 2 }}>{t.r}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .test-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
