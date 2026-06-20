import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import EventCard from '../../components/EventCard';
import { EVENTS } from '../../data/events';
import { useBooking } from '../../context/BookingContext';
import { useFavorites } from '../../context/FavoritesContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { addDays, pad2 } from '../../utils/date';
import { formatPrice } from '../../utils/currency';
import { shareLink } from '../../utils/share';
import venueMapImg from '../../assets/Google Maps Enhances User Experience with New Features and Partnerships 1 (1).jpg';

const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function EventDetail() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { startBooking } = useBooking();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isMobile, isTablet } = useBreakpoint();
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const event = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  const relateds = EVENTS.filter((e) => e.id !== event.id).slice(0, 3);

  useEffect(() => {
    startBooking(event);
  }, [eventId]);

  function handleChooseSeats() {
    navigate(`/events/${event.id}/seats`);
  }

  async function handleShare() {
    const result = await shareLink({ title: event.title, text: `${event.title} at ${event.venue}, ${event.city}` });
    if (result === 'copied') {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  const dates = [3, 4, 9].map((offset) => {
    const d = addDays(new Date(), offset);
    return [WEEKDAYS_SHORT[d.getDay()], pad2(d.getDate())];
  });

  return (
    <div className="page-enter">
      <div style={{ position: 'relative', height: isMobile ? 360 : 520, overflow: 'hidden' }}>
        <img src={event.img} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,14,12,0.2) 0%, rgba(15,14,12,0) 40%, rgba(251,247,241,1) 100%)' }} />
        <div style={{ position: 'absolute', top: 24, left: 'var(--container-pad)', right: 'var(--container-pad)', display: 'flex', justifyContent: 'space-between' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <PillButton size="sm" icon={<Ico.back />} iconLeft style={{ background: 'rgba(251,247,241,0.9)', backdropFilter: 'blur(10px)', border: 'none' }}>
              Back to discover
            </PillButton>
          </Link>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => toggleFavorite(event.id)} style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(251,247,241,0.9)', backdropFilter: 'blur(10px)', border: 'none', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
              <Ico.heart style={{ fill: isFavorite(event.id) ? 'var(--orange)' : 'none', color: isFavorite(event.id) ? 'var(--orange)' : 'var(--ink)' }} />
            </button>
            <button onClick={handleShare} style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', background: 'rgba(251,247,241,0.9)', backdropFilter: 'blur(10px)', border: 'none', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
              <Ico.share />
              {copied && (
                <span className="fade-blur" style={{ position: 'absolute', top: '120%', right: 0, whiteSpace: 'nowrap', background: 'var(--ink)', color: 'var(--cream)', fontFamily: 'Manrope', fontWeight: 600, fontSize: 12, padding: '6px 12px', borderRadius: 999, boxShadow: '0 8px 20px rgba(15,14,12,0.18)' }}>
                  Link copied!
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <section style={{ maxWidth: 1440, margin: isMobile ? '-60px auto 0' : '-120px auto 0', padding: '0 var(--container-pad)', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.5fr 1fr', gap: 48 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              <Tag bg="var(--orange)" color="#fff">{event.category}</Tag>
              <Tag bg="var(--ink)" color="var(--cream)">{event.tag}</Tag>
            </div>
            <h1 style={{ fontSize: 'clamp(40px, 8vw, 96px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.88, marginBottom: 16 }}>{event.title}</h1>
            <p style={{ fontSize: 'clamp(17px, 2.4vw, 22px)', color: 'var(--muted)', fontFamily: 'Manrope', fontWeight: 500, marginBottom: 40, letterSpacing: '-0.01em' }}>{event.subtitle} · {event.artist}</p>

            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 16 : 0, padding: isMobile ? '24px' : '28px 32px', borderRadius: 24, background: 'white', border: '1px solid var(--line)', marginBottom: 48, boxShadow: '0 8px 40px rgba(15,14,12,0.04)' }}>
              {[['Date', event.date], ['Time', event.time + ' — 23:30'], ['Venue', event.venue], ['City', event.city]].map(([k, v], i) => (
                <div key={k} style={{
                  borderRight: !isMobile && i < 3 ? '1px solid var(--line)' : 'none',
                  paddingLeft: !isMobile && i !== 0 ? 24 : 0,
                }}>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: 8 }}>{k.toUpperCase()}</div>
                  <div style={{ fontFamily: 'Manrope', fontSize: 18, fontWeight: 600, letterSpacing: '-0.01em' }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 48 }}>
              <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— ABOUT THE EVENING</div>
              <p style={{ fontSize: 20, lineHeight: 1.55, letterSpacing: '-0.01em', marginBottom: 20 }}>
                A two-hour set performed in near-total darkness, then slowly lit by 340 paper lanterns suspended overhead. The audience sits on the floor. Phones are surrendered at the door and returned after.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--muted)' }}>
                Doors open 60 minutes before showtime. Seating is general admission with reserved sections for Lumen+ members. Drinks and a light dinner of cured fish, sourdough, and preserved citrus are available from 19:00.
              </p>
            </div>

            <div style={{ marginBottom: 48 }}>
              <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 18 }}>— HIGHLIGHTS</div>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 12 }}>
                {[['Paper lantern stage design', 'Commissioned for this run'], ['Surround-sound spatial mix', '16-channel rig by Funkhaus'], ['Dinner pairing available', 'Add on during checkout'], ['Phone-free venue', 'All devices checked at door']].map(([t, s]) => (
                  <div key={t} style={{ padding: 20, borderRadius: 20, background: 'white', border: '1px solid var(--line)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--orange-soft)', display: 'grid', placeItems: 'center', color: 'var(--orange)' }}><Ico.check /></div>
                      <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 15 }}>{t}</div>
                    </div>
                    <div style={{ color: 'var(--muted)', fontSize: 14, paddingLeft: 38 }}>{s}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 48 }}>
              <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 18 }}>— THE VENUE</div>
              <div style={{ borderRadius: 24, overflow: 'hidden', position: 'relative', height: isMobile ? 200 : 280, background: 'var(--ink)' }}>
                <img src={venueMapImg} alt="Venue" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75 }} />
                <div style={{ position: 'absolute', bottom: isMobile ? 16 : 24, left: isMobile ? 16 : 24, right: isMobile ? 16 : 24, color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em' }}>{event.venue}</div>
                    <div style={{ opacity: 0.75, fontSize: 14, marginTop: 4 }}>Nalepastraße 18 · 12459 {event.city}</div>
                  </div>
                  <PillButton size="sm" style={{ background: 'rgba(255,255,255,0.95)', border: 'none' }} icon={<Ico.arrowUp />}>Directions</PillButton>
                </div>
              </div>
            </div>
          </div>

          <aside>
            <div style={{ position: isTablet ? 'static' : 'sticky', top: 96, borderRadius: 28, background: 'white', padding: isMobile ? 24 : 32, border: '1px solid var(--line)', boxShadow: '0 20px 60px rgba(15,14,12,0.06)' }}>
              <div style={{ marginBottom: 20 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 6 }}>FROM</div>
                <div style={{ fontFamily: 'Manrope', fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>{formatPrice(event.price, event)}<span style={{ fontSize: 18, fontWeight: 500, color: 'var(--muted)' }}> / seat</span></div>
              </div>

              <div style={{ padding: '12px 16px', borderRadius: 16, background: 'var(--orange-soft)', color: 'var(--orange)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--orange)' }} />
                <div style={{ fontFamily: 'Manrope', fontSize: 14, fontWeight: 600 }}>Only 23 seats left at this tier</div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 10 }}>CHOOSE A DATE</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  {dates.map(([d, n], i) => (
                    <button key={i} onClick={() => setSelectedDateIdx(i)} style={{
                      padding: '14px 8px', borderRadius: 16,
                      background: selectedDateIdx === i ? 'var(--ink)' : 'transparent',
                      color: selectedDateIdx === i ? 'var(--cream)' : 'var(--ink)',
                      border: selectedDateIdx === i ? 'none' : '1px solid var(--line-strong)',
                      cursor: 'pointer', fontFamily: 'Manrope',
                    }}>
                      <div style={{ fontSize: 12, opacity: 0.6 }}>{d}</div>
                      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>{n}</div>
                      <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>May</div>
                    </button>
                  ))}
                </div>
              </div>

              <PillButton primary size="lg" icon={<Ico.arrow />} onClick={handleChooseSeats} style={{ width: '100%', justifyContent: 'center' }}>Choose seats</PillButton>

              <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--line)', fontSize: 13, color: 'var(--muted)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Ico.lock /> Secure checkout · refundable up to 48h</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Ico.check /> Instant mobile ticket</div>
              </div>
            </div>
          </aside>
        </div>

        <div style={{ marginTop: 96, paddingBottom: 96 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em' }}>You might also like</h2>
            <Link to="/tickets" style={{ textDecoration: 'none' }}><PillButton size="md" icon={<Ico.arrow />}>See all</PillButton></Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 24 }}>
            {relateds.map((e, i) => <EventCard key={e.id} e={e} i={i} onClick={() => startBooking(e)} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
