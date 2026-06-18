export default function Tag({ children, color = 'var(--ink)', bg = 'var(--cream)' }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '6px 12px', borderRadius: 999,
      background: bg, color, fontSize: 12, fontWeight: 600,
      fontFamily: 'Manrope', letterSpacing: '-0.005em',
    }}>{children}</span>
  );
}
