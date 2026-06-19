import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import Ico from '../icons/Ico';
import { useCity } from '../context/CityContext';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { CITIES, EVENTS } from '../data/events';
import useGeolocation from '../hooks/useGeolocation';
import useBreakpoint from '../hooks/useBreakpoint';

const BTN_H = 40;

function IconBtn({ children, badge, onClick, title }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      title={title}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        width: BTN_H, height: BTN_H, borderRadius: '50%',
        background: hover ? 'rgba(15,14,12,0.05)' : 'transparent',
        border: '1px solid rgba(15,14,12,0.13)',
        display: 'grid', placeItems: 'center',
        cursor: 'pointer', transition: 'background 0.15s',
        flexShrink: 0, padding: 0,
      }}>
      <span style={{ color: '#6B6559', display: 'flex' }}>{children}</span>
      {badge != null && (
        <span style={{
          position: 'absolute', top: -4, right: -4,
          minWidth: 18, height: 18, borderRadius: 9,
          background: '#E5382A', color: '#fff',
          fontSize: 10, fontFamily: 'Manrope', fontWeight: 700,
          display: 'grid', placeItems: 'center', padding: '0 4px',
          border: '2px solid #FAFAFA',
        }}>{badge}</span>
      )}
    </button>
  );
}

const pillBase = {
  height: BTN_H, borderRadius: 999, cursor: 'pointer',
  fontFamily: 'Manrope', fontWeight: 600, fontSize: 14,
  display: 'flex', alignItems: 'center', padding: '0 18px',
  whiteSpace: 'nowrap', transition: 'all 0.15s',
};

export default function NavBar() {
  const { selectedCity, setSelectedCity } = useCity();
  const { user, signOut } = useAuth();
  const { favoriteIds } = useFavorites();
  const { status, trigger } = useGeolocation((city) => setSelectedCity(city));
  const { isTablet } = useBreakpoint();
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const cityPickerRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    if (!showCityPicker) return;
    function handleClickOutside(e) {
      if (cityPickerRef.current && !cityPickerRef.current.contains(e.target)) {
        setShowCityPicker(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showCityPicker]);

  useEffect(() => {
    if (!showSearch) return;
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        closeSearch();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showSearch]);

  const searchResults = searchQuery.trim()
    ? EVENTS.filter((e) => {
        const needle = searchQuery.toLowerCase().trim();
        return [e.title, e.subtitle, e.artist, e.category, e.city, e.venue]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(needle));
      }).slice(0, 6)
    : [];

  function closeSearch() {
    setShowSearch(false);
    setSearchQuery('');
  }

  function handleSearchResultClick(e) {
    closeSearch();
    navigate(`/events/${e.id}`);
  }

  const firstName = user
    ? (user.name ? user.name.split(' ')[0] : user.email.split('@')[0])
    : '';
  const initials = user
    ? (user.name ? user.name[0] : user.email[0]).toUpperCase()
    : '';

  function handleSignOut() {
    signOut();
    setShowUserMenu(false);
    setShowMobileMenu(false);
    navigate('/');
  }

  function go(to) {
    navigate(to);
    setShowMobileMenu(false);
  }

  const navLinks = [
    { to: '/', label: 'Discover', end: true },
    { to: '/this-week', label: 'This week', end: false },
    { to: '/for-you', label: 'For you', end: false },
    { to: '/host', label: 'Host an event', end: false },
  ];

  const searchBox = (
    <div ref={searchRef} style={{ position: isTablet ? 'static' : 'relative' }}>
      <IconBtn title="Search" onClick={() => setShowSearch((v) => !v)}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </IconBtn>
      {showSearch && (
        <div style={isTablet ? {
          position: 'fixed', top: 70, left: 16, right: 16, zIndex: 100,
          background: 'white', border: '1px solid var(--line-strong)', borderRadius: 20,
          padding: 12, boxShadow: '0 16px 48px rgba(15,14,12,0.12)',
        } : {
          position: 'absolute', top: 'calc(100% + 8px)', left: 0, zIndex: 100,
          background: 'white', border: '1px solid var(--line-strong)', borderRadius: 20,
          padding: 12, boxShadow: '0 16px 48px rgba(15,14,12,0.12)', width: 320,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px', borderRadius: 12, border: '1px solid var(--line-strong)' }}>
            <span style={{ color: 'var(--muted)', display: 'flex', flexShrink: 0 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search location or event…"
              style={{ flex: 1, padding: '10px 0', background: 'transparent', border: 'none', outline: 'none', color: 'var(--ink)', fontSize: 14, fontFamily: 'DM Sans' }}
            />
          </div>

          {searchQuery.trim() && (
            <div style={{ marginTop: 8, maxHeight: 320, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {searchResults.length === 0 ? (
                <div style={{ padding: '12px 10px', color: 'var(--muted)', fontSize: 13, fontFamily: 'Manrope' }}>No events found.</div>
              ) : (
                searchResults.map((e) => (
                  <button key={e.id} onClick={() => handleSearchResultClick(e)} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 12,
                    border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={(ev) => ev.currentTarget.style.background = '#F4F4F4'}
                  onMouseLeave={(ev) => ev.currentTarget.style.background = 'transparent'}>
                    <img src={e.img} alt={e.title} style={{ width: 40, height: 40, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 13, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'DM Sans' }}>{e.city} · {e.date}</div>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (isTablet) {
    return (
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(250,250,250,0.92)', backdropFilter: 'blur(18px)',
        borderBottom: '1px solid rgba(15,14,12,0.07)',
      }}>
        <div style={{
          padding: '14px var(--container-pad)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
        }}>
          <Link to="/" onClick={() => setShowMobileMenu(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'inherit', flexShrink: 0 }}>
            <div style={{ width: 34, height: 34, borderRadius: 12, background: 'var(--ink)', display: 'grid', placeItems: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--orange)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 30%, rgba(255,91,31,0.4), transparent 60%)' }} />
            </div>
            <span style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 20, letterSpacing: '-0.03em' }}>lumen</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {searchBox}
            <IconBtn title="Saved events" badge={favoriteIds.length > 0 ? favoriteIds.length : null} onClick={() => go('/wishlist')}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </IconBtn>
            <button
              aria-label="Menu"
              onClick={() => setShowMobileMenu((v) => !v)}
              style={{
                width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(15,14,12,0.13)',
                background: showMobileMenu ? 'rgba(15,14,12,0.06)' : 'transparent',
                display: 'grid', placeItems: 'center', cursor: 'pointer', flexShrink: 0,
              }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round">
                {showMobileMenu ? (
                  <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                ) : (
                  <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
                )}
              </svg>
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div style={{
            borderTop: '1px solid var(--line)', background: '#FFFFFF',
            padding: '20px var(--container-pad) 28px', height: 'calc(100vh - 64px)', overflowY: 'auto',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 20 }}>
              {navLinks.map(({ to, label, end }) => (
                <NavLink key={to} to={to} end={end} onClick={() => setShowMobileMenu(false)}
                  style={({ isActive }) => ({
                    padding: '14px 4px', fontFamily: 'Manrope', fontWeight: 600, fontSize: 17,
                    color: isActive ? 'var(--ink)' : 'var(--muted)', textDecoration: 'none',
                    borderBottom: '1px solid var(--line)',
                  })}>
                  {label}
                </NavLink>
              ))}
            </div>

            <div style={{ marginBottom: 20 }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: 10 }}>LOCATION</div>
              <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }} className="no-scrollbar">
                <button onClick={trigger} style={{
                  flexShrink: 0, padding: '10px 16px', borderRadius: 999, border: 'none',
                  background: 'var(--orange-soft)', color: 'var(--orange)',
                  fontFamily: 'Manrope', fontWeight: 600, fontSize: 13, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
                }}>
                  <Ico.location />
                  {status === 'loading' ? 'Detecting…' : status === 'denied' ? 'Access denied' : 'Near me'}
                </button>
                {CITIES.map((c) => (
                  <button key={c} onClick={() => setSelectedCity(c)} style={{
                    flexShrink: 0, padding: '10px 16px', borderRadius: 999,
                    border: '1px solid ' + (selectedCity === c ? 'var(--ink)' : 'var(--line-strong)'),
                    background: selectedCity === c ? 'var(--ink)' : 'transparent',
                    color: selectedCity === c ? 'var(--cream)' : 'var(--ink)',
                    fontFamily: 'Manrope', fontWeight: 500, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap',
                  }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {user ? (
              <div style={{ marginBottom: 20, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span style={{
                    width: 36, height: 36, borderRadius: '50%', background: 'var(--ink)', color: 'var(--cream)',
                    fontFamily: 'Manrope', fontWeight: 700, fontSize: 14, display: 'grid', placeItems: 'center', flexShrink: 0,
                  }}>{initials}</span>
                  <div>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 15 }}>{user.name || firstName}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{user.email}</div>
                  </div>
                </div>
                <button onClick={handleSignOut} style={{
                  width: '100%', padding: '12px 4px', textAlign: 'left', border: 'none', background: 'transparent',
                  color: '#C0392B', fontFamily: 'Manrope', fontWeight: 600, fontSize: 15, cursor: 'pointer',
                }}>
                  Sign out
                </button>
              </div>
            ) : (
              <button onClick={() => go('/sign-in')} style={{
                width: '100%', padding: '14px', borderRadius: 999, marginBottom: 12,
                border: '1px solid rgba(15,14,12,0.13)', background: 'transparent', color: 'var(--ink)',
                fontFamily: 'Manrope', fontWeight: 600, fontSize: 15, cursor: 'pointer',
              }}>
                Sign in
              </button>
            )}

            <button onClick={() => go('/tickets')} style={{
              width: '100%', padding: '14px', borderRadius: 999,
              border: 'none', background: 'var(--ink)', color: 'var(--cream)',
              fontFamily: 'Manrope', fontWeight: 600, fontSize: 15, cursor: 'pointer',
            }}>
              Get tickets
            </button>
          </div>
        )}
      </nav>
    );
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(250,250,250,0.88)', backdropFilter: 'blur(18px)',
      borderBottom: '1px solid rgba(15,14,12,0.07)',
    }}>
      <div style={{
        maxWidth: 1440, margin: '0 auto', padding: '14px var(--container-pad)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24,
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'inherit', flexShrink: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 12, background: 'var(--ink)', display: 'grid', placeItems: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--orange)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 30%, rgba(255,91,31,0.4), transparent 60%)' }} />
          </div>
          <span style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 20, letterSpacing: '-0.03em' }}>lumen</span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 28, fontSize: 15, fontFamily: 'Manrope', fontWeight: 500 }}>
          {navLinks.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}
              style={({ isActive }) => ({
                color: isActive ? 'var(--ink)' : 'var(--muted)',
                textDecoration: 'none', transition: 'color 0.15s',
              })}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {/* Icon buttons */}
          {searchBox}

          <IconBtn title="Saved events" badge={favoriteIds.length > 0 ? favoriteIds.length : null} onClick={() => navigate('/wishlist')}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </IconBtn>

          {/* Divider */}
          <div style={{ width: 1, height: 22, background: 'rgba(15,14,12,0.1)', margin: '0 2px' }} />

          {/* City selector */}
          <div ref={cityPickerRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setShowCityPicker(!showCityPicker)}
              style={{
                ...pillBase,
                border: '1px solid rgba(15,14,12,0.13)', background: 'transparent',
                gap: 6, padding: '0 14px',
                color: selectedCity === 'All Cities' ? 'var(--muted)' : 'var(--ink)',
              }}>
              <Ico.pin />
              {selectedCity === 'All Cities' ? 'All Cities' : selectedCity}
            </button>
            {showCityPicker && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 100,
                background: 'white', border: '1px solid var(--line-strong)', borderRadius: 20,
                padding: 8, boxShadow: '0 16px 48px rgba(15,14,12,0.12)', minWidth: 200,
              }}>
                <button onClick={() => { trigger(); setShowCityPicker(false); }} style={{
                  width: '100%', padding: '10px 14px', borderRadius: 12, border: 'none',
                  background: 'var(--orange-soft)', color: 'var(--orange)',
                  fontFamily: 'Manrope', fontWeight: 600, fontSize: 13, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4,
                }}>
                  <Ico.location />
                  {status === 'loading' ? 'Detecting…' : status === 'denied' ? 'Access denied' : 'Near me'}
                </button>
                <div style={{ height: 1, background: 'var(--line)', margin: '8px 0' }} />
                {CITIES.map((c) => (
                  <button key={c} onClick={() => { setSelectedCity(c); setShowCityPicker(false); }} style={{
                    width: '100%', padding: '10px 14px', borderRadius: 12, border: 'none',
                    background: selectedCity === c ? 'var(--cream-2)' : 'transparent',
                    color: 'var(--ink)', fontFamily: 'Manrope', fontWeight: selectedCity === c ? 600 : 400,
                    fontSize: 14, cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => { if (selectedCity !== c) e.currentTarget.style.background = '#F6F6F6'; }}
                  onMouseLeave={(e) => { if (selectedCity !== c) e.currentTarget.style.background = 'transparent'; }}>
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            /* ── Logged-in user pill + dropdown ── */
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  ...pillBase,
                  border: '1px solid rgba(15,14,12,0.13)', background: 'transparent',
                  color: 'var(--ink)', gap: 6, padding: '0 10px 0 5px',
                }}>
                {/* Avatar */}
                <span style={{
                  width: 30, height: 30, borderRadius: '50%',
                  background: 'var(--ink)', color: 'var(--cream)',
                  fontFamily: 'Manrope', fontWeight: 700, fontSize: 13,
                  display: 'grid', placeItems: 'center', flexShrink: 0,
                }}>{initials}</span>
                {/* Chevron */}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{ transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {showUserMenu && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 100,
                  background: 'white', border: '1px solid var(--line-strong)', borderRadius: 20,
                  padding: 8, boxShadow: '0 16px 48px rgba(15,14,12,0.12)', minWidth: 220,
                }}>
                  {/* User info header */}
                  <div style={{ padding: '10px 14px 12px', borderBottom: '1px solid var(--line)', marginBottom: 4 }}>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 15, color: 'var(--ink)', marginBottom: 2 }}>
                      {user.name || firstName}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'DM Sans' }}>{user.email}</div>
                  </div>

                  {[
                    { label: 'For you', icon: <Ico.sparkle />, to: '/for-you' },
                    { label: 'Saved events', icon: <Ico.heart />, to: '/for-you' },
                    { label: 'My tickets', icon: <Ico.ticket />, to: '/for-you' },
                  ].map(({ label, icon, to }) => (
                    <button key={label} onClick={() => { navigate(to); setShowUserMenu(false); }} style={{
                      width: '100%', padding: '10px 14px', borderRadius: 12, border: 'none',
                      background: 'transparent', color: 'var(--ink)',
                      fontFamily: 'Manrope', fontWeight: 500, fontSize: 14,
                      cursor: 'pointer', textAlign: 'left',
                      display: 'flex', alignItems: 'center', gap: 10,
                      transition: 'background 0.12s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#F4F4F4'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                      <span style={{ color: 'var(--muted)', display: 'flex' }}>{icon}</span>
                      {label}
                    </button>
                  ))}

                  <div style={{ height: 1, background: 'var(--line)', margin: '4px 8px' }} />

                  <button onClick={handleSignOut} style={{
                    width: '100%', padding: '10px 14px', borderRadius: 12, border: 'none',
                    background: 'transparent', color: '#C0392B',
                    fontFamily: 'Manrope', fontWeight: 600, fontSize: 14,
                    cursor: 'pointer', textAlign: 'left',
                    display: 'flex', alignItems: 'center', gap: 10,
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(229,56,42,0.06)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* ── Guest buttons ── */
            <Link to="/sign-in" style={{ textDecoration: 'none' }}>
              <button style={{
                ...pillBase,
                border: '1px solid rgba(15,14,12,0.13)', background: 'transparent',
                color: 'var(--ink)',
              }}>
                Sign in
              </button>
            </Link>
          )}

          {/* Get tickets (filled dark) — always visible */}
          <Link to="/tickets" style={{ textDecoration: 'none' }}>
            <button style={{
              ...pillBase,
              border: 'none', background: 'var(--ink)',
              color: 'var(--cream)',
            }}>
              Get tickets
            </button>
          </Link>
        </div>
      </div>

      {showUserMenu && (
        <div onClick={() => setShowUserMenu(false)} style={{ position: 'fixed', inset: 0, zIndex: 49 }} />
      )}
    </nav>
  );
}
