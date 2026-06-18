import { useState } from 'react';
import PillButton from './PillButton';
import Ico from '../icons/Ico';
import useBreakpoint from '../hooks/useBreakpoint';

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function NewsletterSignup() {
  const { isMobile } = useBreakpoint();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    if (!isValidEmail(email)) { setError('Please enter a valid email address.'); return; }
    setError('');
    setSubscribed(true);
  }

  if (subscribed) {
    return (
      <div className="fade-blur" style={{
        display: 'flex', alignItems: 'center', gap: 12, maxWidth: 420, width: '100%', padding: '14px 18px',
        borderRadius: 999, background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.35)', boxSizing: 'border-box',
      }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#10B981', display: 'grid', placeItems: 'center', color: '#fff', flexShrink: 0 }}>
          <Ico.check style={{ width: 14, height: 14 }} />
        </div>
        <span style={{ fontFamily: 'Manrope', fontSize: 14, color: 'var(--cream)' }}>You're in! First curation lands Monday.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 420, width: '100%' }}>
      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 10, flexWrap: 'wrap' }}>
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
          placeholder="your@email.com"
          style={{
            flex: isMobile ? '0 0 auto' : '1 1 200px', width: isMobile ? '100%' : 'auto', height: 52, padding: '0 18px', borderRadius: 999,
            border: `1px solid ${error ? '#E5382A' : 'rgba(255,255,255,0.15)'}`,
            background: 'rgba(255,255,255,0.06)', color: 'var(--cream)', fontSize: 15, lineHeight: 'normal',
            outline: 'none', fontFamily: 'DM Sans', boxSizing: 'border-box',
          }}
        />
        <PillButton primary size="md" style={isMobile ? { width: '100%', justifyContent: 'center' } : {}}>Subscribe</PillButton>
      </div>
      {error && (
        <div style={{ marginTop: 10, color: '#FF8A75', fontSize: 13, fontFamily: 'Manrope' }}>{error}</div>
      )}
    </form>
  );
}
