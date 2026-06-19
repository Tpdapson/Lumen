import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import EventCard from '../../components/EventCard';
import Footer from '../../components/Footer';
import { EVENTS, INTERESTS, UPCOMING, COLLECTIONS } from '../../data/events';
import { useBooking } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useCity } from '../../context/CityContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { formatPrice } from '../../utils/currency';
import darkBg from '../../assets/Dark.jpeg';

function resolveEvent(id) {
  return EVENTS.find((e) => e.id === id);
}

const CONFETTI_COLORS = ['#FF5B1F', '#1F2937', '#F4B400', '#34A853', '#4285F4', '#E5382A'];

function Confetti() {
  const pieces = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    delay: Math.random() * 0.3,
    duration: 1.6 + Math.random() * 1,
    rotate: Math.random() * 360,
    width: 6 + Math.random() * 6,
    height: 10 + Math.random() * 8,
  })), []);
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, pointerEvents: 'none', overflow: 'hidden' }}>
      {pieces.map((p) => (
        <span key={p.id} className="confetti-piece" style={{
          left: p.left + '%',
          width: p.width, height: p.height,
          background: p.color, borderRadius: 2,
          transform: `rotate(${p.rotate}deg)`,
          animationDuration: p.duration + 's',
          animationDelay: p.delay + 's',
        }} />
      ))}
    </div>
  );
}

function UpcomingCard({ u, i }) {
  const [hover, setHover] = useState(false);
  const { isMobile } = useBreakpoint();
  const event = resolveEvent(u.eventId);
  if (!event) return null;
  return (
    <Link to={`/events/${event.id}`} className="float-in"
      style={{ animationDelay: (i * 80) + 'ms', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '90px 1fr' : '140px 1fr auto',
        gap: isMobile ? 14 : 24, alignItems: 'center', padding: isMobile ? 14 : 20, borderRadius: 24,
        background: hover ? 'white' : 'var(--cream-2)', border: '1px solid ' + (hover ? 'var(--line-strong)' : 'transparent'),
        transition: 'all 0.2s', cursor: 'pointer', boxShadow: hover ? '0 8px 32px rgba(15,14,12,0.06)' : 'none',
      }}>
        <div style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '16/10' }}>
          <img src={event.img} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div>
          <h3 style={{ fontFamily: 'Manrope', fontSize: isMobile ? 16 : 22, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 4, lineHeight: 1.1 }}>{event.title}</h3>
          <div style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 8 }}>{event.venue}, {event.city}</div>
          <div style={{ display: 'flex', gap: 12, fontSize: 13, fontFamily: 'Manrope', color: 'var(--muted)', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.cal /> {u.date}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.ticket /> {u.seats}</span>
          </div>
          {isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
              <Tag bg="rgba(22,163,74,0.1)" color="#16A34A">Confirmed</Tag>
              <PillButton size="sm">View ticket</PillButton>
            </div>
          )}
        </div>
        {!isMobile && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
            <Tag bg="rgba(22,163,74,0.1)" color="#16A34A">Confirmed</Tag>
            <PillButton size="sm">View ticket</PillButton>
          </div>
        )}
      </div>
    </Link>
  );
}

function SavedCard({ e, i }) {
  const [hover, setHover] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const faved = isFavorite(e.id);
  return (
    <div className="float-in" style={{ animationDelay: (i * 70) + 'ms', position: 'relative' }}>
      <Link to={`/events/${e.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '4/5', position: 'relative', marginBottom: 16 }}>
          <img src={e.img} alt={e.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: hover ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.7s cubic-bezier(0.22,1,0.36,1)' }} />
          <div style={{ position: 'absolute', top: 16, left: 16 }}><Tag bg="rgba(251,247,241,0.95)">{e.category}</Tag></div>
          <div style={{ position: 'absolute', bottom: 16, left: 16, padding: '8px 14px', borderRadius: 999, background: 'rgba(15,14,12,0.55)', backdropFilter: 'blur(12px)', color: 'white', fontFamily: 'Manrope', fontWeight: 600, fontSize: 13 }}>from {formatPrice(e.price, e)}</div>
        </div>
      </Link>
      <button onClick={() => toggleFavorite(e.id)} style={{ position: 'absolute', top: 16, right: 16, width: 40, height: 40, borderRadius: '50%', background: faved ? 'var(--orange)' : 'rgba(251,247,241,0.9)', border: 'none', display: 'grid', placeItems: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
        <Ico.heart style={{ fill: faved ? '#fff' : 'none', color: faved ? '#fff' : 'var(--ink)', width: 16, height: 16 }} />
      </button>
      <h3 style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{e.title}</h3>
      <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>{e.subtitle}</div>
      <div style={{ display: 'flex', gap: 16, marginTop: 12, color: 'var(--muted)', fontSize: 13, fontFamily: 'Manrope' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.cal /> {e.date}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.pin /> {e.city}</span>
      </div>
    </div>
  );
}

export default function ForYou() {
  const { isMobile, isTablet } = useBreakpoint();
  const { user } = useAuth();
  const { selectedCity } = useCity();
  const displayName = user
    ? (user.name || user.email.split('@')[0])
    : 'Guest';
  const firstName = displayName.split(' ')[0];
  const initials = displayName[0].toUpperCase();

  const { favoriteIds } = useFavorites();
  const [interests, setInterests] = useState(['Live music', 'Dining', 'Theatre']);
  const { startBooking } = useBooking();
  const [discoverMode, setDiscoverMode] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  function toggleInterest(i) {
    setInterests((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
  }

  function toggleDiscoverMode() {
    setDiscoverMode((prev) => {
      const next = !prev;
      if (next) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      }
      return next;
    });
  }

  const saved = favoriteIds.map(resolveEvent).filter(Boolean);
  const collections = COLLECTIONS.map((col) => ({ ...col, events: col.eventIds.map(resolveEvent).filter(Boolean) }));

  return (
    <div className="page-enter">
      {showConfetti && <Confetti />}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '56px var(--container-pad) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr', gap: isMobile ? 32 : 48, alignItems: 'center' }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 18 }}>— PERSONALIZED</div>
            <h1 style={{ fontSize: 'clamp(44px, 8vw, 96px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.88, marginBottom: 20 }}>
              For you,<br /><span style={{ color: 'var(--orange)' }}>{firstName}.</span>
            </h1>
            <p style={{ fontSize: 'clamp(17px, 2.2vw, 20px)', lineHeight: 1.55, color: 'var(--muted)', maxWidth: 480, marginBottom: 32 }}>
              Events hand-picked from your taste profile. The more you book, the sharper this gets.
            </p>
            <div style={{ display: 'flex', gap: 24, padding: '24px 0', borderTop: '1px solid var(--line)', flexWrap: 'wrap' }}>
              {[['12', 'Events attended'], ['3', 'Coming up'], ['4.9', 'Avg. rating given']].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: 'Manrope', fontSize: 36, fontWeight: 800, letterSpacing: '-0.04em' }}>{n}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13, fontFamily: 'Manrope' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: isTablet ? 'stretch' : 'flex-end' }}>
            <div style={{ width: isTablet ? '100%' : 420, maxWidth: 420, borderRadius: 28, background: `linear-gradient(180deg, rgba(15,14,12,0.77), rgba(15,14,12,0.95)), url(${darkBg}) center/cover`, color: 'var(--cream)', padding: isMobile ? 28 : 36, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--orange)', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'Manrope', fontWeight: 800, fontSize: 22 }}>{initials}</div>
                  <div>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em' }}>{displayName}</div>
                    <div style={{ opacity: 0.6, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}><Ico.pin /> {selectedCity === 'All Cities' ? 'Worldwide' : selectedCity}</div>
                  </div>
                </div>

                <div className="mono" style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.15em', marginBottom: 12 }}>YOUR TASTE PROFILE</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                  {INTERESTS.map((i) => (
                    <button key={i} onClick={() => toggleInterest(i)} style={{ padding: '8px 14px', borderRadius: 999, background: interests.includes(i) ? 'var(--orange)' : 'rgba(255,255,255,0.06)', color: interests.includes(i) ? '#fff' : 'rgba(255,255,255,0.7)', border: '1px solid ' + (interests.includes(i) ? 'var(--orange)' : 'rgba(255,255,255,0.1)'), fontFamily: 'Manrope', fontWeight: 500, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>{i}</button>
                  ))}
                </div>

                <div className="mono" style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.15em', marginBottom: 10 }}>MATCH STRENGTH</div>
                <div style={{ display: 'flex', gap: 3 }}>
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: i < 16 ? 'var(--orange)' : 'rgba(255,255,255,0.1)' }} />
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, opacity: 0.5, fontFamily: 'Manrope' }}>
                  <span>Casual</span><span>Obsessed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '80px var(--container-pad) 0' }}>
        <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— YOUR UPCOMING</div>
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 28, lineHeight: 1 }}>Coming up soon</h2>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 16 }}>
          {UPCOMING.map((u, i) => <UpcomingCard key={i} u={u} i={i} />)}
        </div>
      </section>

      {collections.map((col, ci) => (
        <section key={ci} style={{ maxWidth: 1440, margin: '0 auto', padding: '80px var(--container-pad) 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 10 }}>— RECOMMENDED</div>
              <h2 style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1 }}>{col.title}</h2>
            </div>
            <Link to="/tickets" style={{ textDecoration: 'none' }}><PillButton size="md" icon={<Ico.arrow />}>See all</PillButton></Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 24 }}>
            {col.events.map((e, i) => <EventCard key={e.id + i} e={e} i={i} onClick={() => startBooking(e)} />)}
          </div>
        </section>
      ))}

      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '80px var(--container-pad) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 10 }}>— SAVED</div>
            <h2 style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1 }}>Your wishlist</h2>
          </div>
        </div>
        {saved.length === 0 ? (
          <div style={{ padding: '48px 32px', borderRadius: 24, border: '1px dashed var(--line-strong)', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🤍</div>
            <div style={{ fontFamily: 'Manrope', fontSize: 18, fontWeight: 700, marginBottom: 6 }}>No saved events yet</div>
            <div style={{ color: 'var(--muted)', fontSize: 14 }}>Tap the heart on any event to save it here.</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 24 }}>
            {saved.map((e, i) => <SavedCard key={e.id} e={e} i={i} />)}
          </div>
        )}
      </section>

      <section style={{ maxWidth: 1440, margin: '96px auto 0', padding: '0 var(--container-pad)' }}>
        <div style={{ borderRadius: 32, padding: isMobile ? 32 : 72, background: 'var(--cream-2)', display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr', gap: isMobile ? 32 : 48, alignItems: 'center' }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 16 }}>— DISCOVER MODE</div>
            <h2 style={{ fontSize: 'clamp(34px, 5.5vw, 56px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 20 }}>Feeling adventurous?</h2>
            <p style={{ fontSize: 18, lineHeight: 1.55, color: 'var(--muted)', maxWidth: 440, marginBottom: 32 }}>Turn on Discover Mode and we'll surface events outside your usual taste — the best surprises are the ones you didn't search for.</p>
            <PillButton
              primary={!discoverMode}
              size="lg"
              icon={discoverMode ? <Ico.check /> : <Ico.sparkle />}
              onClick={toggleDiscoverMode}
              style={discoverMode ? { background: '#1F8A4C', color: '#fff', border: 'none' } : {}}
            >
              {discoverMode ? 'Discover Mode is ON' : 'Enable Discover Mode'}
            </PillButton>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[{ img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80&auto=format&fit=crop', label: 'Outdoor Cinema' }, { img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80&auto=format&fit=crop', label: 'Supper Club' }, { img: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?w=600&q=80&auto=format&fit=crop', label: 'Dawn Hike' }, { img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=600&q=80&auto=format&fit=crop', label: 'Jazz Basement' }].map((x, i) => (
              <div key={i} style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', aspectRatio: '1' }}>
                <img src={x.img} alt={x.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(15,14,12,0.65))' }} />
                <div style={{ position: 'absolute', bottom: 14, left: 14, fontFamily: 'Manrope', fontWeight: 700, fontSize: 15, color: 'white' }}>{x.label}</div>
                <div style={{ position: 'absolute', top: 10, right: 10 }}><Tag bg="rgba(255,255,255,0.2)" color="#fff">New</Tag></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
