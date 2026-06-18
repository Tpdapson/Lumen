import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useBreakpoint from '../../hooks/useBreakpoint';

const HERO_IMG = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=85&auto=format&fit=crop';

function Field({ label, type = 'text', value, onChange, placeholder, autoComplete, helper }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{ display: 'block', fontFamily: 'Manrope', fontWeight: 600, fontSize: 13, color: '#0F0E0C', marginBottom: 7 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '14px 16px', borderRadius: 14,
          border: `1.5px solid ${focused ? '#FF5B1F' : 'rgba(15,14,12,0.13)'}`,
          background: focused ? '#fff' : '#F9F8F6',
          fontSize: 15, fontFamily: 'DM Sans', color: '#0F0E0C',
          outline: 'none', transition: 'all 0.18s',
          boxShadow: focused ? '0 0 0 3px rgba(255,91,31,0.1)' : 'none',
          boxSizing: 'border-box',
        }}
      />
      {helper && <div style={{ fontSize: 12, color: '#9B9388', fontFamily: 'Manrope', marginTop: 5 }}>{helper}</div>}
    </div>
  );
}

export default function SignUp() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { isTablet } = useBreakpoint();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !password) { setError('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setError('Enter a valid email address.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => {
      signUp(name, email);
      setLoading(false);
      navigate('/');
    }, 1300);
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr', minHeight: '100vh', background: '#fff' }}>
      {/* Left — image panel */}
      <div style={{ position: 'relative', overflow: 'hidden', display: isTablet ? 'none' : 'block' }}>
        <img src={HERO_IMG} alt="Event" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(15,14,12,0.15) 0%, rgba(15,14,12,0.78) 100%)' }} />

        {/* Logo on image */}
        <Link to="/" style={{ position: 'absolute', top: 40, left: 44, display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 34, height: 34, borderRadius: 11, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', display: 'grid', placeItems: 'center' }}>
            <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#FF5B1F' }} />
          </div>
          <span style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 20, color: '#fff', letterSpacing: '-0.03em' }}>lumen</span>
        </Link>

        {/* Stats strip */}
        <div style={{ position: 'absolute', bottom: 56, left: 44, right: 44 }}>
          <div style={{ display: 'flex', gap: 2, marginBottom: 24 }}>
            {['Live music', 'Dining', 'Theatre', 'Workshops', 'Conferences'].map((tag, i) => (
              <span key={tag} style={{
                padding: '6px 12px', borderRadius: 999,
                background: i === 0 ? '#FF5B1F' : 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(8px)',
                color: '#fff', fontSize: 12, fontFamily: 'Manrope', fontWeight: 500,
              }}>{tag}</span>
            ))}
          </div>
          <div style={{ fontFamily: 'Manrope', fontSize: 30, fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: 20 }}>
            Join 40,000+ people<br />discovering great events.
          </div>
          <div style={{ display: 'flex', gap: 32 }}>
            {[['9 cities', 'across Europe'], ['1,400+', 'host partners'], ['98%', 'show-up rate']].map(([n, l]) => (
              <div key={n}>
                <div style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: '-0.03em' }}>{n}</div>
                <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, fontFamily: 'Manrope' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — form panel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: isTablet ? '40px 24px' : '60px 64px', background: '#FAFAFA', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          {isTablet && (
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 28 }}>
              <div style={{ width: 30, height: 30, borderRadius: 10, background: '#0F0E0C', display: 'grid', placeItems: 'center' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5B1F' }} />
              </div>
              <span style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 18, color: '#0F0E0C', letterSpacing: '-0.03em' }}>lumen</span>
            </Link>
          )}
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#FF5B1F', letterSpacing: '0.18em', marginBottom: 14 }}>— CREATE ACCOUNT</div>
            <h1 style={{ fontFamily: 'Manrope', fontSize: 40, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, margin: '0 0 10px' }}>Start your<br />journey.</h1>
            <p style={{ color: '#6B6559', fontSize: 15, margin: 0, lineHeight: 1.5 }}>
              Already have an account?{' '}
              <Link to="/sign-in" style={{ color: '#FF5B1F', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
            </p>
          </div>

          {/* Social sign-up */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
            {[
              { icon: <GoogleIcon />, label: 'Google' },
              { icon: <AppleIcon />, label: 'Apple' },
            ].map(({ icon, label }) => (
              <button key={label} style={{
                flex: 1, padding: '13px 16px', borderRadius: 14,
                border: '1.5px solid rgba(15,14,12,0.12)', background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                fontFamily: 'Manrope', fontWeight: 600, fontSize: 14, color: '#0F0E0C',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#F5F3F0'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}>
                {icon}{label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(15,14,12,0.1)' }} />
            <span style={{ fontFamily: 'Manrope', fontSize: 13, color: '#6B6559', whiteSpace: 'nowrap' }}>or sign up with email</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(15,14,12,0.1)' }} />
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field label="Full name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Müller" autoComplete="name" />
            <Field label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
            <Field
              label="Password" type="password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters" autoComplete="new-password"
              helper={password.length > 0 && password.length < 8 ? 'At least 8 characters required' : ''}
            />

            {error && (
              <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(229,56,42,0.07)', border: '1px solid rgba(229,56,42,0.15)', color: '#C0392B', fontSize: 13, fontFamily: 'Manrope' }}>
                {error}
              </div>
            )}

            {/* Password strength */}
            {password.length > 0 && (
              <div>
                <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                  {[1, 2, 3, 4].map((i) => {
                    const strength = password.length >= 12 ? 4 : password.length >= 10 ? 3 : password.length >= 8 ? 2 : 1;
                    const colors = ['#E5382A', '#F59E0B', '#10B981', '#10B981'];
                    return (
                      <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength ? colors[strength - 1] : 'rgba(15,14,12,0.1)', transition: 'background 0.2s' }} />
                    );
                  })}
                </div>
                <div style={{ fontSize: 11, fontFamily: 'Manrope', color: '#9B9388' }}>
                  {password.length < 8 ? 'Too short' : password.length < 10 ? 'Acceptable' : password.length < 12 ? 'Good' : 'Strong'}
                </div>
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '15px', borderRadius: 14, border: 'none',
              background: loading ? '#888' : '#FF5B1F', color: '#fff',
              fontFamily: 'Manrope', fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'opacity 0.2s', marginTop: 4,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              {loading ? <Spinner /> : 'Create account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: '#9B9388', fontFamily: 'Manrope', lineHeight: 1.6 }}>
            By creating an account you agree to our{' '}
            <a href="#" style={{ color: '#6B6559', textDecoration: 'underline' }}>Terms of Service</a>
            {' '}and{' '}
            <a href="#" style={{ color: '#6B6559', textDecoration: 'underline' }}>Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'spin 0.7s linear infinite' }}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.42.07 2.41.74 3.24.8 1.23-.24 2.41-.96 3.72-.84 1.58.13 2.77.71 3.55 1.82-3.25 1.94-2.48 6.21.49 7.4-.57 1.51-1.32 3.01-3 3.7zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
    </svg>
  );
}
