import { useState } from 'react';

export default function PillButton({ children, primary, dark, onClick, icon, iconLeft, style = {}, size = 'md', disabled }) {
  const [hover, setHover] = useState(false);
  const sizes = {
    sm: { py: 10, px: 16, font: 14 },
    md: { py: 14, px: 22, font: 15 },
    lg: { py: 18, px: 28, font: 16 },
  };
  const s = sizes[size];
  let bg = 'transparent', color = 'var(--ink)', border = '1px solid var(--line-strong)';
  if (primary) { bg = hover && !disabled ? '#E54A10' : 'var(--orange)'; color = '#fff'; border = 'none'; }
  else if (dark) { bg = hover ? '#000' : 'var(--ink)'; color = 'var(--cream)'; border = 'none'; }
  else if (hover) { bg = 'rgba(15,14,12,0.04)'; }
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 10,
        padding: `${s.py}px ${s.px}px`, borderRadius: 999,
        background: bg, color, border,
        fontFamily: 'Manrope', fontWeight: 600, fontSize: s.font,
        letterSpacing: '-0.01em', opacity: disabled ? 0.4 : 1,
        transition: 'all 0.2s ease', ...style,
      }}>
      {iconLeft ? <>{icon}{children}</> : <>{children}{icon}</>}
    </button>
  );
}
