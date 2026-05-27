'use client';

export function SectionDivider({ num, label }: { num: string; label: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        padding: '12px 0',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        margin: '60px 0 40px',
      }}
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.3em',
          color: 'var(--accent)',
          textTransform: 'uppercase',
        }}
      >
        {num}
      </span>
      <div style={{ flex: 1, height: 1, background: 'var(--line)' }} aria-hidden="true" />
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.3em',
          color: 'var(--fg-dim)',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  );
}
