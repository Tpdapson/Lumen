import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import Footer from '../../components/Footer';
import { EVENTS } from '../../data/events';
import { useFavorites } from '../../context/FavoritesContext';
import { useBooking } from '../../context/BookingContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { formatPrice } from '../../utils/currency';
import { shareLink } from '../../utils/share';

function WishlistCard({ e, i }) {
  const [hover, setHover] = useState(false);
  const { toggleFavorite } = useFavorites();
  const { startBooking } = useBooking();
  const navigate = useNavigate();

  return (
    <div
      className="float-in"
      style={{ animationDelay: `${i * 60}ms`, position: 'relative' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Image */}
      <div style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '4/5', position: 'relative', marginBottom: 16, cursor: 'pointer' }}
        onClick={() => { startBooking(e); navigate(`/events/${e.id}`); }}>
        <img
          src={e.img} alt={e.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transform: hover ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.7s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(15,14,12,0.5) 100%)', opacity: hover ? 1 : 0, transition: 'opacity 0.3s' }} />

        {/* Category */}
        <div style={{ position: 'absolute', top: 14, left: 14 }}>
          <Tag bg="rgba(251,247,241,0.95)">{e.category}</Tag>
        </div>

        {/* Remove heart */}
        <button
          onClick={(evt) => { evt.stopPropagation(); toggleFavorite(e.id); }}
          title="Remove from wishlist"
          style={{
            position: 'absolute', top: 14, right: 14,
            width: 36, height: 36, borderRadius: '50%', border: 'none',
            background: 'var(--orange)', display: 'grid', placeItems: 'center',
            cursor: 'pointer', transition: 'transform 0.18s, background 0.18s',
            transform: hover ? 'scale(1.12)' : 'scale(1)',
          }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Price */}
        <div style={{ position: 'absolute', bottom: 14, left: 14, padding: '7px 13px', borderRadius: 999, background: 'rgba(15,14,12,0.6)', backdropFilter: 'blur(10px)', color: '#fff', fontFamily: 'Manrope', fontWeight: 600, fontSize: 13 }}>
          from {formatPrice(e.price, e)}
        </div>
      </div>

      {/* Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontFamily: 'Manrope', fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 4 }}>{e.title}</h3>
          <div style={{ color: 'var(--muted)', fontSize: 13 }}>{e.subtitle}</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 10, color: 'var(--muted)', fontSize: 13, fontFamily: 'Manrope' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Ico.cal />{e.date}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Ico.pin />{e.city}</span>
          </div>
        </div>
        <button
          onClick={() => { startBooking(e); navigate(`/events/${e.id}`); }}
          style={{ width: 40, height: 40, borderRadius: '50%', background: hover ? 'var(--ink)' : 'var(--cream-2)', color: hover ? 'var(--cream)' : 'var(--ink)', border: 'none', display: 'grid', placeItems: 'center', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0, transform: hover ? 'rotate(-45deg)' : 'none' }}>
          <Ico.arrow />
        </button>
      </div>
    </div>
  );
}

export default function Wishlist() {
  const { favoriteIds } = useFavorites();
  const { isMobile, isTablet } = useBreakpoint();
  const saved = favoriteIds.map((id) => EVENTS.find((e) => e.id === id)).filter(Boolean);
  const [copied, setCopied] = useState(false);

  async function handleShareWishlist() {
    const result = await shareLink({ title: 'My Lumen wishlist', text: "Check out what I'm eyeing on Lumen" });
    if (result === 'copied') {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <div className="page-enter">
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '56px var(--container-pad) 0' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— YOUR WISHLIST</div>
            <h1 style={{ fontSize: 'clamp(44px, 8vw, 88px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.9, margin: 0 }}>
              Saved<br />
              <span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}>
                events{saved.length > 0 && <span style={{ color: 'var(--orange)', fontStyle: 'normal' }}> ({saved.length})</span>}.
              </span>
            </h1>
          </div>
          {saved.length > 0 && (
            <Link to="/tickets" style={{ textDecoration: 'none' }}>
              <PillButton size="lg" icon={<Ico.arrow />}>Browse more events</PillButton>
            </Link>
          )}
        </div>

        {/* Empty state */}
        {saved.length === 0 ? (
          <div style={{ padding: isMobile ? '56px 24px' : '96px 48px', borderRadius: 32, border: '1.5px dashed rgba(15,14,12,0.15)', textAlign: 'center' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#F4F4F4', margin: '0 auto 24px', display: 'grid', placeItems: 'center' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h2 style={{ fontFamily: 'Manrope', fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 10 }}>Nothing saved yet</h2>
            <p style={{ color: 'var(--muted)', fontSize: 17, maxWidth: 400, margin: '0 auto 32px', lineHeight: 1.55 }}>
              Tap the heart on any event to save it here. Your wishlist stays between sessions.
            </p>
            <Link to="/tickets" style={{ textDecoration: 'none' }}>
              <PillButton primary size="lg" icon={<Ico.arrow />}>Discover events</PillButton>
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 28 }}>
            {saved.map((e, i) => <WishlistCard key={e.id} e={e} i={i} />)}
          </div>
        )}

        {/* Share strip — only when events exist */}
        {saved.length > 0 && (
          <div style={{ marginTop: 80, padding: isMobile ? '28px 24px' : '40px 48px', borderRadius: 28, background: 'white', border: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 4 }}>Share your wishlist</div>
              <div style={{ color: 'var(--muted)', fontSize: 14 }}>Let friends know what you're eyeing this season.</div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <PillButton size="md" icon={<Ico.share />} onClick={handleShareWishlist}>{copied ? 'Copied!' : 'Copy link'}</PillButton>
              <PillButton size="md" dark icon={<Ico.arrow />}>Invite a friend</PillButton>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
