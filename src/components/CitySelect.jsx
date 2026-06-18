const SIZES = {
  sm: { padding: '10px 38px 10px 16px', fontSize: 14 },
  md: { padding: '14px 40px 14px 20px', fontSize: 14 },
};

export default function CitySelect({ value, onChange, options, size = 'md', style = {} }) {
  const s = SIZES[size];
  return (
    <div style={{ position: 'relative', display: 'inline-flex', ...style }}>
      <select value={value} onChange={onChange} style={{
        ...s, borderRadius: 999, border: '1px solid var(--line-strong)', background: 'transparent',
        fontFamily: 'Manrope', fontWeight: 500, color: 'var(--ink)', cursor: 'pointer',
        appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', outline: 'none',
      }}>
        {options.map((c) => <option key={c}>{c}</option>)}
      </select>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', pointerEvents: 'none' }}>
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
