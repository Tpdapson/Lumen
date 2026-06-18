export default function Chip({ active, children, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '10px 18px', borderRadius: 999,
      background: active ? 'var(--ink)' : 'transparent',
      color: active ? 'var(--cream)' : 'var(--ink)',
      border: active ? '1px solid var(--ink)' : '1px solid var(--line-strong)',
      fontFamily: 'Manrope', fontWeight: 500, fontSize: 14,
      transition: 'all 0.2s', whiteSpace: 'nowrap',
    }}>{children}</button>
  );
}
