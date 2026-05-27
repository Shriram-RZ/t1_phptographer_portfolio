import Image from 'next/image';
import { SERVICES } from '@/lib/data';

export function Services() {
  return (
    <section
      id="services"
      style={{ padding: '100px 0', borderTop: '1px solid var(--line)' }}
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
            § 03 — Engagements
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
            Services
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--fg-dim)', letterSpacing: '0.18em', textTransform: 'uppercase', textAlign: 'right' }}>
            By request<br />Limited intake
          </div>
        </div>

        {/* Service list */}
        <div style={{ marginTop: 30, borderTop: '1px solid var(--line)' }}>
          {SERVICES.map((s) => (
            <a
              key={s.n}
              href="#contact"
              className="service-row"
              data-cursor="hover"
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr auto 200px 40px',
                gap: 24,
                alignItems: 'center',
                padding: '28px 0',
                borderBottom: '1px solid var(--line)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'padding 0.4s',
                textDecoration: 'none',
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.18em', color: 'var(--fg-dim)' }}>
                {s.n}
              </span>
              <h4
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: 600,
                  fontSize: 'clamp(28px, 4.5vw, 58px)',
                  lineHeight: '0.95',
                  letterSpacing: '-0.035em',
                  color: 'var(--fg)',
                  transition: 'transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.3s',
                  position: 'relative',
                  zIndex: 2,
                }}
                className="service-title"
              >
                {s.t}
              </h4>
              <span style={{ fontFamily: "'Inter Tight', system-ui, sans-serif", fontSize: 13, color: 'var(--fg-dim)', maxWidth: 240, lineHeight: 1.45, textAlign: 'right' }}>
                {s.d}
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.18em', color: 'var(--fg-dim)', textTransform: 'uppercase', textAlign: 'right' }}>
                {s.tag}
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 18,
                  color: 'var(--fg-dim)',
                  transition: 'transform 0.4s, color 0.3s',
                }}
                className="service-arrow"
              >
                ↗
              </span>
              <Image
                src={s.img}
                alt=""
                width={160}
                height={100}
                className="service-row-img"
                loading="lazy"
                unoptimized
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .service-row:hover { padding-left: 18px; }
        .service-row:hover .service-title { transform: translateX(14px); }
        .service-row:hover .service-arrow { color: var(--accent); transform: translateX(8px); }
        @media (max-width: 900px) {
          .service-row { grid-template-columns: 40px 1fr 40px !important; }
          .service-row > span:nth-child(3),
          .service-row > span:nth-child(4),
          .service-row > img { display: none !important; }
        }
      `}</style>
    </section>
  );
}
