import { Link } from 'react-router-dom';
import useBreakpoint from '../hooks/useBreakpoint';

export default function Footer() {
  const { isMobile, isTablet } = useBreakpoint();
  return (
    <footer style={{ marginTop: 96, background: 'var(--cream-2)', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '48px var(--container-pad) 40px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile || isTablet ? '1fr 1fr' : '2fr 1fr 1fr 1fr',
          gap: isMobile ? 28 : isTablet ? 36 : 48,
        }}>
          <div style={{ gridColumn: isMobile || isTablet ? '1 / -1' : 'auto', marginBottom: isMobile || isTablet ? 12 : 0 }}>
            <div style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 32, letterSpacing: '-0.03em' }}>lumen<span style={{ color: 'var(--orange)' }}>.</span></div>
            <p style={{ color: 'var(--muted)', fontSize: 14, maxWidth: 320, marginTop: 12, lineHeight: 1.5 }}>Tickets to rooms worth being in. Made in Lisbon + Berlin.</p>
          </div>
          {[
            ['Discover', [['This week', '/this-week'], ['Editor\'s picks', '/tickets'], ['Near you', '/tickets']]],
            ['Company', [['About', '/host'], ['Hosts', '/host'], ['Careers', '/']]],
            ['Legal', [['Terms', '/'], ['Privacy', '/'], ['Refunds', '/']]],
          ].map(([h, items]) => (
            <div key={h}>
              <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 13, marginBottom: 14 }}>{h}</div>
              {items.map(([label, to]) => (
                <Link key={label} to={to} style={{ display: 'block', color: 'var(--muted)', fontSize: 14, marginBottom: 8, textDecoration: 'none' }}>{label}</Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
