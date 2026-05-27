import { CAMERAS, LENSES, PROCESS } from '@/lib/data';

export function Gear() {
  return (
    <section
      id="studio"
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
            § 05 — Studio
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
            Gear &amp; Process
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--fg-dim)', letterSpacing: '0.18em', textTransform: 'uppercase', textAlign: 'right' }}>
            Equipment list<br />Workflow
          </div>
        </div>

        {/* Gear grid */}
        <div
          className="gear-grid stagger"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr 1fr 1fr',
            gap: 24,
            marginTop: 46,
          }}
        >
          {/* Camera bodies */}
          <div
            style={{
              border: '1px solid var(--line)',
              padding: 24,
              background: 'var(--bg-2)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.2em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 18 }}>
              Camera bodies <span style={{ color: 'var(--accent)' }}>/ 05</span>
            </div>
            <ul style={{ listStyle: 'none' }}>
              {CAMERAS.map((c) => (
                <li
                  key={c.t}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: 12,
                    padding: '10px 0',
                    borderBottom: '1px dashed var(--line-2)',
                    fontFamily: "'Inter Tight', system-ui, sans-serif",
                    fontSize: 13,
                    color: 'var(--fg)',
                  }}
                >
                  {c.t}
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--fg-dim)', letterSpacing: '0.1em' }}>{c.s}</span>
                </li>
              ))}
            </ul>
            <div className="gear-card-big">MEDIUM<br /><span className="gear-card-big outline" style={{ display: 'block' }}>FORMAT</span></div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.2em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
              Primary capture — 150MP backs
            </div>
          </div>

          {/* Selected glass */}
          <div
            style={{
              border: '1px solid var(--line)',
              padding: 24,
              background: 'var(--bg-2)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.2em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 18 }}>
              Selected glass <span style={{ color: 'var(--accent)' }}>/ 05</span>
            </div>
            <ul style={{ listStyle: 'none' }}>
              {LENSES.map((l) => (
                <li
                  key={l.t}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: 12,
                    padding: '10px 0',
                    borderBottom: '1px dashed var(--line-2)',
                    fontFamily: "'Inter Tight', system-ui, sans-serif",
                    fontSize: 13,
                    color: 'var(--fg)',
                  }}
                >
                  {l.t}
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--fg-dim)', letterSpacing: '0.1em' }}>{l.s}</span>
                </li>
              ))}
            </ul>
            <div className="gear-card-big outline">PRIME<br /><span className="gear-card-big outline" style={{ display: 'block' }}>ONLY</span></div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.2em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
              No zooms on editorial sets.
            </div>
          </div>

          {/* Lighting + post */}
          <div
            style={{
              border: '1px solid var(--line)',
              padding: 24,
              background: 'var(--bg-2)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.2em', color: 'var(--fg-dim)', textTransform: 'uppercase', marginBottom: 18 }}>
              Lighting · post <span style={{ color: 'var(--accent)' }}>/ 04</span>
            </div>
            <ul style={{ listStyle: 'none' }}>
              {[
                { t: 'Profoto Pro-11', s: '2400 W' },
                { t: 'Briese Focus 77', s: 'Hard light' },
                { t: 'Aputure Nova P600c', s: 'Continuous' },
                { t: 'Capture One 23', s: 'Tethered' },
              ].map((item) => (
                <li
                  key={item.t}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: 12,
                    padding: '10px 0',
                    borderBottom: '1px dashed var(--line-2)',
                    fontFamily: "'Inter Tight', system-ui, sans-serif",
                    fontSize: 13,
                    color: 'var(--fg)',
                  }}
                >
                  {item.t}
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--fg-dim)', letterSpacing: '0.1em' }}>{item.s}</span>
                </li>
              ))}
            </ul>
            <div className="gear-card-big">HAND<br /><span className="gear-card-big outline" style={{ display: 'block' }}>GRADED</span></div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.2em', color: 'var(--fg-dim)', textTransform: 'uppercase' }}>
              Every frame finished in-house.
            </div>
          </div>
        </div>

        {/* Process strip */}
        <div className="process-grid">
          {PROCESS.map((p) => (
            <div
              key={p.n}
              style={{ background: 'var(--bg-2)', padding: 22 }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase' }}>
                — {p.n}
              </div>
              <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 500, fontSize: 20, letterSpacing: '-0.02em', color: 'var(--fg)', marginTop: 18 }}>
                {p.t}
              </div>
              <div style={{ fontFamily: "'Inter Tight', system-ui, sans-serif", fontSize: 12, color: 'var(--fg-dim)', marginTop: 8, lineHeight: 1.5 }}>
                {p.d}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .gear-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
