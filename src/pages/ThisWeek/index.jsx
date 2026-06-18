import { useState } from 'react';
import { Link } from 'react-router-dom';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import EventCard from '../../components/EventCard';
import CitySelect from '../../components/CitySelect';
import NewsletterSignup from '../../components/NewsletterSignup';
import Footer from '../../components/Footer';
import { EVENTS, DAYS, SCHEDULE, KILN_SESSION, CITIES } from '../../data/events';
import { useBooking } from '../../context/BookingContext';
import { useCity } from '../../context/CityContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { formatWeekRangeHeader } from '../../utils/date';
import { formatPrice } from '../../utils/currency';

function resolveEvent(eventId) {
  if (eventId === 'kiln-sessions') return KILN_SESSION;
  return EVENTS.find((e) => e.id === eventId) || null;
}

function ScheduleRow({ s, i }) {
  const [hover, setHover] = useState(false);
  const { isMobile } = useBreakpoint();
  const event = resolveEvent(s.eventId);
  if (!event) return null;
  return (
    <Link to={`/events/${event.id}`} className="float-in"
      style={{ animationDelay: (i * 80) + 'ms', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? 'auto 1fr' : '100px 1fr auto',
        gap: isMobile ? 14 : 24, alignItems: 'center', padding: isMobile ? '14px 16px' : '20px 28px', borderRadius: 24,
        background: hover ? 'white' : 'transparent', border: '1px solid ' + (hover ? 'var(--line-strong)' : 'var(--line)'),
        transition: 'all 0.25s', cursor: 'pointer', boxShadow: hover ? '0 8px 32px rgba(15,14,12,0.05)' : 'none',
      }}>
        <div style={{ fontFamily: 'Manrope', fontSize: isMobile ? 18 : 28, fontWeight: 800, letterSpacing: '-0.03em', color: s.highlight ? 'var(--orange)' : 'var(--ink)' }}>{s.time}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 12 : 18 }}>
          <div style={{ width: isMobile ? 56 : 72, height: isMobile ? 56 : 72, borderRadius: 18, overflow: 'hidden', flexShrink: 0 }}>
            <img src={event.img} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: hover ? 'scale(1.08)' : 'scale(1)', transition: 'transform 0.5s' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <h3 style={{ fontFamily: 'Manrope', fontSize: isMobile ? 16 : 22, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{event.title}</h3>
              {s.highlight && <Tag bg="var(--orange)" color="#fff">Pick</Tag>}
            </div>
            {!isMobile && <div style={{ color: 'var(--muted)', fontSize: 14 }}>{event.subtitle} · {event.artist || event.category}</div>}
            <div style={{ display: 'flex', gap: 14, marginTop: 6, color: 'var(--muted)', fontSize: 13, fontFamily: 'Manrope' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.pin /> {event.venue}, {event.city}</span>
            </div>
            {isMobile && <div style={{ fontFamily: 'Manrope', fontSize: 15, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 6 }}>{formatPrice(event.price, event)}</div>}
          </div>
        </div>
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Manrope', fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>{formatPrice(event.price, event)}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>per person</div>
            </div>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: hover ? 'var(--orange)' : 'var(--cream-2)', color: hover ? '#fff' : 'var(--ink)', display: 'grid', placeItems: 'center', transition: 'all 0.25s', transform: hover ? 'rotate(-45deg)' : 'rotate(0)' }}>
              <Ico.arrow />
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

const TODAY_INDEX = Math.max(0, DAYS.findIndex((d) => d.tag === 'Today'));

export default function ThisWeek() {
  const [activeDay, setActiveDay] = useState(TODAY_INDEX);
  const { selectedCity, setSelectedCity } = useCity();
  const { startBooking } = useBooking();
  const { isMobile, isTablet } = useBreakpoint();

  const daySchedule = SCHEDULE.filter((s) => {
    if (s.day !== activeDay) return false;
    if (selectedCity === 'All Cities') return true;
    const event = resolveEvent(s.eventId);
    return event?.city === selectedCity;
  });

  const highlights = SCHEDULE.filter((s) => {
    if (!s.highlight) return false;
    if (selectedCity === 'All Cities') return true;
    const event = resolveEvent(s.eventId);
    return event?.city === selectedCity;
  }).map((s) => resolveEvent(s.eventId)).filter(Boolean);

  return (
    <div className="page-enter">
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '56px var(--container-pad) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— {formatWeekRangeHeader(DAYS)}</div>
            <h1 style={{ fontSize: 'clamp(44px, 8vw, 88px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.9 }}>
              This<br /><span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}>week.</span>
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <CitySelect value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} options={CITIES} />
            <PillButton size="md" icon={<Ico.filter />}>Filters</PillButton>
          </div>
        </div>

        <div className="no-scrollbar" style={{ display: 'flex', gap: 10, marginBottom: 56, overflowX: 'auto', paddingBottom: isMobile ? 4 : 0 }}>
          {DAYS.map((d, i) => (
            <button key={i} onClick={() => setActiveDay(i)} style={{
              flex: isMobile ? '0 0 88px' : '1 1 0', padding: '20px 12px', borderRadius: 20, textAlign: 'center',
              background: activeDay === i ? 'var(--ink)' : 'white', color: activeDay === i ? 'var(--cream)' : 'var(--ink)',
              border: activeDay === i ? 'none' : '1px solid var(--line)', transition: 'all 0.25s', cursor: 'pointer', position: 'relative',
            }}>
              <div style={{ fontSize: 13, opacity: 0.6, fontFamily: 'Manrope', fontWeight: 500 }}>{d.label}</div>
              <div style={{ fontFamily: 'Manrope', fontSize: 36, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1 }}>{d.num}</div>
              <div style={{ fontSize: 12, fontFamily: 'Manrope', marginTop: 4, opacity: 0.5 }}>{d.month}</div>
              {d.tag && <div style={{ position: 'absolute', top: -8, right: -4, padding: '3px 8px', borderRadius: 999, background: 'var(--orange)', color: '#fff', fontSize: 10, fontFamily: 'Manrope', fontWeight: 700 }}>{d.tag}</div>}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 8 }}>
                {SCHEDULE.filter((s) => s.day === i).map((_, j) => (
                  <div key={j} style={{ width: 6, height: 6, borderRadius: '50%', background: activeDay === i ? 'var(--orange)' : 'var(--line-strong)' }} />
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 20 }}>
          — {DAYS[activeDay].label.toUpperCase()}, {DAYS[activeDay].month.toUpperCase()} {DAYS[activeDay].num} · {daySchedule.length} EVENT{daySchedule.length !== 1 ? 'S' : ''}
        </div>
        {daySchedule.length === 0 ? (
          <div style={{ padding: isMobile ? '40px 20px' : 64, borderRadius: 28, background: 'white', border: '1px solid var(--line)', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Manrope', fontSize: 24, fontWeight: 700, marginBottom: 8, letterSpacing: '-0.02em' }}>Nothing scheduled yet</div>
            <div style={{ color: 'var(--muted)', fontSize: 16 }}>Check another day, or browse all events.</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {daySchedule.map((s, i) => <ScheduleRow key={i} s={s} i={i} />)}
          </div>
        )}
      </section>

      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '96px var(--container-pad) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— HIGHLIGHTS</div>
            <h2 style={{ fontSize: 'clamp(34px, 5.5vw, 56px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95 }}>
              Editor's picks<br /><span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}>this week.</span>
            </h2>
          </div>
          <Link to="/tickets" style={{ textDecoration: 'none' }}><PillButton size="md" icon={<Ico.arrow />}>View all</PillButton></Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 24 }}>
          {highlights.slice(0, 3).map((e, i) => <EventCard key={e.id + i} e={e} i={i} onClick={() => startBooking(e)} />)}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{ maxWidth: 1440, margin: '96px auto 0', padding: '0 var(--container-pad)' }}>
        <div style={{ borderRadius: 32, background: 'var(--ink)', color: 'var(--cream)', display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr', overflow: 'hidden', position: 'relative', minHeight: isMobile ? 'auto' : 360 }}>
          <div style={{ padding: isMobile ? 32 : 64, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', left: -80, bottom: -80, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, var(--orange), transparent 70%)', opacity: 0.3 }} />
            <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 16 }}>— LUMEN WEEKLY</div>
            <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 16 }}>Get the weekly<br />curation in your inbox.</h2>
            <p style={{ fontSize: 16, opacity: 0.65, lineHeight: 1.5, maxWidth: 420, marginBottom: 28 }}>Hand-picked by our editorial team. One email, every Monday, no spam.</p>
            <NewsletterSignup />
          </div>
          {!isTablet && (
            <div style={{ position: 'relative' }}>
              <img src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1000&q=80&auto=format&fit=crop" alt="Event" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, var(--ink), transparent 30%)' }} />
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
