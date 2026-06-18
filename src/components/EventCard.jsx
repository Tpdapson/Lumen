import { useState } from 'react';
import { Link } from 'react-router-dom';
import Ico from '../icons/Ico';
import Tag from './Tag';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice } from '../utils/currency';

export default function EventCard({ e, i = 0, onClick }) {
  const [hover, setHover] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const faved = isFavorite(e.id);

  function handleHeart(evt) {
    evt.preventDefault();
    evt.stopPropagation();
    toggleFavorite(e.id);
  }

  return (
    <Link to={`/events/${e.id}`} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="float-in"
      style={{ animationDelay: (i * 70) + 'ms', cursor: 'pointer', position: 'relative', textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '4/5', position: 'relative', marginBottom: 16 }}>
        <img src={e.img} alt={e.title} style={{
          width: '100%', height: '100%', objectFit: 'cover',
          transform: hover ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.22,1,0.36,1)',
        }} />

        {/* Category tag — top left */}
        <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 6 }}>
          <Tag bg="rgba(251,247,241,0.95)">{e.category}</Tag>
        </div>

        {/* Heart — top right */}
        <button
          onClick={handleHeart}
          style={{
            position: 'absolute', top: 14, right: 14,
            width: 36, height: 36, borderRadius: '50%', border: 'none',
            background: faved ? 'var(--orange)' : 'rgba(251,247,241,0.88)',
            backdropFilter: 'blur(8px)',
            display: 'grid', placeItems: 'center', cursor: 'pointer',
            transition: 'all 0.2s',
            opacity: faved ? 1 : (hover ? 1 : 0.7),
            transform: faved ? 'scale(1.08)' : 'scale(1)',
          }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill={faved ? '#fff' : 'none'}
            stroke={faved ? '#fff' : 'var(--ink)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Arrow — bottom right */}
        <div style={{
          position: 'absolute', bottom: 16, right: 16,
          width: 44, height: 44, borderRadius: '50%',
          background: hover ? 'var(--orange)' : 'rgba(251,247,241,0.95)',
          color: hover ? '#fff' : 'var(--ink)',
          display: 'grid', placeItems: 'center', transition: 'all 0.25s',
          transform: hover ? 'rotate(-45deg)' : 'rotate(0)',
        }}>
          <Ico.arrow />
        </div>

        {/* Price — bottom left */}
        <div style={{
          position: 'absolute', bottom: 16, left: 16,
          padding: '8px 14px', borderRadius: 999,
          background: 'rgba(15,14,12,0.55)', backdropFilter: 'blur(12px)', color: 'white',
          fontFamily: 'Manrope', fontWeight: 600, fontSize: 13,
        }}>
          from {formatPrice(e.price, e)}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{e.title}</h3>
          <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>{e.subtitle}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 12, color: 'var(--muted)', fontSize: 13, fontFamily: 'Manrope' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.cal /> {e.date}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.pin /> {e.city}</span>
      </div>
    </Link>
  );
}
