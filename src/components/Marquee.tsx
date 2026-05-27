export function Marquee() {
  const words = ['FASHION', 'EDITORIAL', 'PORTRAIT', 'EXPERIMENTAL', 'CAMPAIGN', 'ARCHIVE 014', 'CINEMATIC', 'STILL FRAMES'];

  const items = [...words, ...words].map((w, i) => (
    <span
      key={i}
      style={{
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 'clamp(36px, 6vw, 84px)',
        lineHeight: '0.85',
        letterSpacing: '-0.03em',
        color: i % 3 === 1 ? 'var(--fg)' : 'transparent',
        WebkitTextStroke: i % 3 === 1 ? 'none' : '1px var(--fg)',
        marginRight: 64,
      }}
    >
      {w}
      <span
        style={{
          display: 'inline-block',
          width: 6,
          height: 6,
          background: 'var(--accent)',
          borderRadius: '50%',
          verticalAlign: 'middle',
          margin: '0 24px 0.12em',
        }}
        aria-hidden="true"
      />
    </span>
  ));

  return (
    <div
      style={{
        overflow: 'hidden',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        padding: '22px 0',
        background: 'var(--bg)',
      }}
      aria-hidden="true"
    >
      <div className="marquee-track" style={{ display: 'flex', gap: 0 }}>
        {items}
      </div>
    </div>
  );
}
