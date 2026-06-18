import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useBreakpoint from '../../hooks/useBreakpoint';

const HERO_IMG = 'https://images.unsplash.com/photo-1514533212735-5df27d970db0?w=1400&q=85&auto=format&fit=crop';

function Field({ label, type = 'text', value, onChange, placeholder, autoComplete }) {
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
    </div>
  );
}

export default function SignIn() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const { isTablet } = useBreakpoint();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setError('Enter a valid email address.'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => {
      signIn(email);
      setLoading(false);
      navigate('/');
    }, 1200);
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr', minHeight: '100vh', background: '#fff' }}>
      {/* Left — image panel */}
      <div style={{ position: 'relative', overflow: 'hidden', display: isTablet ? 'none' : 'block' }}>
        <img src={HERO_IMG} alt="Event" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,14,12,0.25) 0%, rgba(15,14,12,0.72) 100%)' }} />

        {/* Logo on image */}
        <Link to="/" style={{ position: 'absolute', top: 40, left: 44, display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 34, height: 34, borderRadius: 11, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', display: 'grid', placeItems: 'center' }}>
            <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#FF5B1F' }} />
          </div>
          <span style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 20, color: '#fff', letterSpacing: '-0.03em' }}>lumen</span>
        </Link>

        {/* Quote */}
        <div style={{ position: 'absolute', bottom: 56, left: 44, right: 44 }}>
          <div style={{ fontFamily: 'Manrope', fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 16 }}>
            "The best nights<br />start with a plan."
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'Manrope', fontWeight: 700, fontSize: 14 }}>O</div>
            <div>
              <div style={{ color: '#fff', fontFamily: 'Manrope', fontWeight: 600, fontSize: 14 }}>Olafur A.</div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, fontFamily: 'Manrope' }}>Midnight Bloom, Berlin</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right — form panel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: isTablet ? '40px 24px' : '60px 64px', background: '#FAFAFA' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          {isTablet && (
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 32 }}>
              <div style={{ width: 30, height: 30, borderRadius: 10, background: '#0F0E0C', display: 'grid', placeItems: 'center' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5B1F' }} />
              </div>
              <span style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 18, color: '#0F0E0C', letterSpacing: '-0.03em' }}>lumen</span>
            </Link>
          )}
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#FF5B1F', letterSpacing: '0.18em', marginBottom: 14 }}>— WELCOME BACK</div>
            <h1 style={{ fontFamily: 'Manrope', fontSize: 40, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, margin: '0 0 10px' }}>Sign in to<br />Lumen.</h1>
            <p style={{ color: '#6B6559', fontSize: 15, margin: 0, lineHeight: 1.5 }}>
              Don't have an account?{' '}
              <Link to="/sign-up" style={{ color: '#FF5B1F', fontWeight: 600, textDecoration: 'none' }}>Create one</Link>
            </p>
          </div>

          {/* Social sign-in */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
            {[
              { icon: <GoogleIcon />, label: 'Continue with Google' },
              { icon: <AppleIcon />, label: 'Continue with Apple' },
            ].map(({ icon, label }) => (
              <button key={label} style={{
                width: '100%', padding: '13px 20px', borderRadius: 14,
                border: '1.5px solid rgba(15,14,12,0.12)', background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                fontFamily: 'Manrope', fontWeight: 600, fontSize: 15, color: '#0F0E0C',
                cursor: 'pointer', transition: 'border-color 0.15s, background 0.15s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#F5F3F0'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}>
                {icon}{label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(15,14,12,0.1)' }} />
            <span style={{ fontFamily: 'Manrope', fontSize: 13, color: '#6B6559' }}>or continue with email</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(15,14,12,0.1)' }} />
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                <label style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 13 }}>Password</label>
                <a href="#" style={{ fontFamily: 'Manrope', fontSize: 13, color: '#FF5B1F', fontWeight: 500, textDecoration: 'none' }}>Forgot?</a>
              </div>
              <Field type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
            </div>

            {error && (
              <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(229,56,42,0.07)', border: '1px solid rgba(229,56,42,0.15)', color: '#C0392B', fontSize: 13, fontFamily: 'Manrope' }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '15px', borderRadius: 14, border: 'none',
              background: loading ? '#888' : '#0F0E0C', color: '#FBF7F1',
              fontFamily: 'Manrope', fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'opacity 0.2s', marginTop: 4,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              {loading ? <Spinner /> : 'Sign in'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: '#9B9388', fontFamily: 'Manrope', lineHeight: 1.6 }}>
            By continuing, you agree to Lumen's{' '}
            <a href="#" style={{ color: '#6B6559', textDecoration: 'underline' }}>Terms</a>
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
