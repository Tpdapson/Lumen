import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import Chip from '../../components/Chip';
import EventCard from '../../components/EventCard';
import CitySelect from '../../components/CitySelect';
import NewsletterSignup from '../../components/NewsletterSignup';
import Footer from '../../components/Footer';
import { EVENTS, CATEGORIES, CITIES } from '../../data/events';
import { useBooking } from '../../context/BookingContext';
import { useCity } from '../../context/CityContext';
import { useFavorites } from '../../context/FavoritesContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { formatPrice } from '../../utils/currency';
import { parseEventDate, isSameDay } from '../../utils/date';

export default function Home() {
  const { startBooking } = useBooking();
  const { selectedCity, setSelectedCity } = useCity();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isMobile, isTablet } = useBreakpoint();
  const [cat, setCat] = useState('All');
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewMonth, setViewMonth] = useState(() => { const d = new Date(); d.setDate(1); d.setHours(0, 0, 0, 0); return d; });
  const navigate = useNavigate();
  const cityPickerRef = useRef(null);
  const datePickerRef = useRef(null);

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
    if (!showDatePicker) return;
    function handleClickOutside(e) {
      if (datePickerRef.current && !datePickerRef.current.contains(e.target)) {
        setShowDatePicker(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDatePicker]);

  const cityEvents = selectedCity === 'All Cities' ? EVENTS : EVENTS.filter((e) => e.city === selectedCity);
  const heroPool = cityEvents.length > 0 ? cityEvents : EVENTS;
  const hero = heroPool[0];
  const secondary = heroPool[1] || heroPool[0];
  const tertiary = heroPool[2] || heroPool[0];

  const filtered = EVENTS.filter((e) =>
    (cat === 'All' || e.category === cat) &&
    (selectedCity === 'All Cities' || e.city === selectedCity) &&
    (!selectedDate || isSameDay(parseEventDate(e.date), selectedDate))
  );

  useEffect(() => {
    setVisibleCount(6);
  }, [cat, selectedCity, selectedDate]);

  const visibleEvents = filtered.slice(0, visibleCount);

  function handleSelect(event) {
    startBooking(event);
    navigate(`/events/${event.id}`);
  }

  return (
    <div className="page-enter">
      {/* Location picker */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '28px var(--container-pad) 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'DM Sans', fontSize: 17, color: 'var(--muted)' }}>Find an event in:</span>
          <div ref={cityPickerRef} style={{ position: 'relative' }}>
            <button onClick={() => setShowCityPicker((v) => !v)} style={{
              display: 'flex', alignItems: 'center', gap: 7, background: 'transparent', border: 'none',
              cursor: 'pointer', padding: '4px 2px', color: 'var(--ink)',
            }}>
              <Ico.pin style={{ color: 'var(--orange)', width: 18, height: 18 }} />
              <span style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 20, letterSpacing: '-0.02em' }}>{selectedCity}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                style={{ color: 'var(--muted)', transform: showCityPicker ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {showCityPicker && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)', left: 0, zIndex: 100,
                background: 'white', border: '1px solid var(--line-strong)', borderRadius: 20,
                padding: 8, boxShadow: '0 16px 48px rgba(15,14,12,0.12)', minWidth: 200,
              }}>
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
        </div>
      </section>

      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '24px var(--container-pad) 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.4fr 1fr', gap: 20, minHeight: isMobile ? 'auto' : 640 }}>
          {/* Hero card */}
          <div onClick={() => handleSelect(hero)} style={{
            position: 'relative', borderRadius: 32, overflow: 'hidden',
            background: `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%), url(${hero.img}) center/cover`,
            cursor: 'pointer', color: 'white', minHeight: isMobile ? 480 : isTablet ? 560 : 'auto',
          }}>
            <div style={{ position: 'absolute', top: 24, left: 24, right: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Tag bg="rgba(255,91,31,0.95)" color="#fff">
                  <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', display: 'inline-block' }} /> {hero.tag}
                </Tag>
                <Tag bg="rgba(255,255,255,0.15)" color="#fff">{hero.category}</Tag>
              </div>
              {!isMobile && (
                <div className="spin-slow" style={{ width: 80, height: 80 }}>
                  <svg viewBox="0 0 100 100" width="80" height="80">
                    <defs><path id="circ" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" /></defs>
                    <text fill="white" fontSize="9" fontFamily="Manrope" fontWeight="600" letterSpacing="2">
                      <textPath href="#circ">BOOK NOW · BOOK NOW · BOOK NOW · </textPath>
                    </text>
                    <circle cx="50" cy="50" r="4" fill="#FF5B1F" />
                  </svg>
                </div>
              )}
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: isMobile ? 24 : 40 }}>
              <div style={{ fontSize: 13, opacity: 0.75, fontFamily: 'Manrope', marginBottom: 10, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500 }}>Featured this weekend</div>
              <h1 style={{ fontSize: 'clamp(40px, 8vw, 92px)', fontWeight: 800, lineHeight: 0.9, letterSpacing: '-0.045em', marginBottom: 20 }}>{hero.title}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontFamily: 'Manrope', fontSize: 14, marginBottom: 28, opacity: 0.9, flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Ico.cal /> {hero.date} · {hero.time}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Ico.pin /> {hero.venue}{hero.venue.includes(hero.city) ? '' : `, ${hero.city}`}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <PillButton primary size={isMobile ? 'md' : 'lg'} icon={<Ico.arrow />}>Reserve from {formatPrice(hero.price, hero)}</PillButton>
                <button
                  onClick={(evt) => { evt.stopPropagation(); toggleFavorite(hero.id); }}
                  style={{ width: 54, height: 54, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.25)', color: 'white', display: 'grid', placeItems: 'center', background: isFavorite(hero.id) ? 'var(--orange)' : 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)', cursor: 'pointer', transition: 'background 0.2s' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite(hero.id) ? '#fff' : 'none'} stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isTablet && !isMobile ? '1fr 1fr' : '1fr', gridTemplateRows: isTablet && !isMobile ? 'auto' : '1fr 0.55fr', gap: 20 }}>
            <div onClick={() => handleSelect(secondary)} style={{
              position: 'relative', overflow: 'hidden',
              background: `linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.7)), url(${secondary.img}) center/cover`,
              cursor: 'pointer', color: 'white', borderRadius: 32, minHeight: isMobile ? 240 : 280,
            }}>
              <div style={{ position: 'absolute', top: 20, left: 20 }}>
                <Tag bg="rgba(255,255,255,0.15)" color="#fff">{secondary.category}</Tag>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 28 }}>
                <h2 style={{ fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 700, lineHeight: 0.95, letterSpacing: '-0.03em', marginBottom: 10 }}>{secondary.title}</h2>
                <div style={{ fontFamily: 'Manrope', fontSize: 13, opacity: 0.85 }}>{secondary.date} · {secondary.city} · from {formatPrice(secondary.price, secondary)}</div>
              </div>
            </div>
            <div onClick={() => handleSelect(tertiary)} style={{
              position: 'relative', overflow: 'hidden',
              background: `linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.75)), url(${tertiary.img}) center/cover`,
              cursor: 'pointer', color: 'white', borderRadius: 32, minHeight: isMobile ? 160 : 'auto',
            }}>
              <div style={{ position: 'absolute', top: 16, left: 16 }}>
                <Tag bg="rgba(255,255,255,0.15)" color="#fff">{tertiary.category}</Tag>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20 }}>
                <h3 style={{ fontFamily: 'Manrope', fontSize: 'clamp(18px, 2.5vw, 22px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: 6 }}>{tertiary.title}</h3>
                <div style={{ fontFamily: 'Manrope', fontSize: 12, opacity: 0.85 }}>{tertiary.date} · {tertiary.city} · from {formatPrice(tertiary.price, tertiary)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section style={{ padding: '28px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', overflow: 'hidden', marginTop: 40 }}>
        <div className="marquee-track" style={{ display: 'flex', whiteSpace: 'nowrap', fontFamily: 'Manrope', fontWeight: 700, fontSize: 'clamp(24px, 4vw, 46px)', letterSpacing: '-0.03em', width: 'fit-content' }}>
          {[...Array(2)].flatMap((_, i) =>
            ['Concerts', 'Nights out', 'Exhibitions', 'Dinners', 'Talks', 'Festivals', 'Workshops', 'Rare rooms'].map((w, j) => (
              <span key={`${i}-${j}`} style={{ display: 'inline-flex', alignItems: 'center', gap: isMobile ? 18 : 36, padding: isMobile ? '0 18px' : '0 36px' }}>
                <span>{w}</span>
                <span style={{ color: 'var(--orange)', fontSize: 20 }}>✦</span>
              </span>
            ))
          )}
        </div>
      </section>

      {/* Browse section */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '72px var(--container-pad) 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— WHAT'S ON</div>
            <h2 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.95 }}>
              Curated<br />
              <span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}>this week.</span>
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <CitySelect value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} options={CITIES} />
            <div ref={datePickerRef} style={{ position: 'relative' }}>
              <PillButton size="md" icon={<Ico.cal />} onClick={() => setShowDatePicker((v) => !v)}>
                {selectedDate ? selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Any date'}
              </PillButton>
              {showDatePicker && (() => {
                const today = new Date(); today.setHours(0, 0, 0, 0);
                const year = viewMonth.getFullYear();
                const month = viewMonth.getMonth();
                const firstOfMonth = new Date(year, month, 1);
                const startOffset = (firstOfMonth.getDay() + 6) % 7;
                const daysInMonth = new Date(year, month + 1, 0).getDate();
                const cells = [...Array(startOffset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1))];
                const isPastMonth = year === today.getFullYear() && month === today.getMonth();
                return (
                  <div style={isMobile ? {
                    position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 200,
                    background: 'white', border: '1px solid var(--line-strong)', borderRadius: 20,
                    padding: 16, boxShadow: '0 16px 48px rgba(15,14,12,0.18)', width: 'min(320px, calc(100vw - 32px))',
                  } : {
                    position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 100,
                    background: 'white', border: '1px solid var(--line-strong)', borderRadius: 20,
                    padding: 16, boxShadow: '0 16px 48px rgba(15,14,12,0.12)', width: 280,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                      <button type="button" disabled={isPastMonth} onClick={() => setViewMonth(new Date(year, month - 1, 1))} style={{
                        width: 28, height: 28, borderRadius: '50%', border: 'none', background: 'transparent',
                        display: 'grid', placeItems: 'center', cursor: isPastMonth ? 'default' : 'pointer',
                        opacity: isPastMonth ? 0.3 : 1, color: 'var(--ink)',
                      }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                      </button>
                      <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 14 }}>
                        {viewMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </div>
                      <button type="button" onClick={() => setViewMonth(new Date(year, month + 1, 1))} style={{
                        width: 28, height: 28, borderRadius: '50%', border: 'none', background: 'transparent',
                        display: 'grid', placeItems: 'center', cursor: 'pointer', color: 'var(--ink)',
                      }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                      </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, marginBottom: 4 }}>
                      {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                        <div key={d} style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)', fontFamily: 'Manrope', padding: '4px 0' }}>{d}</div>
                      ))}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
                      {cells.map((d, i) => {
                        if (!d) return <div key={i} />;
                        const disabled = d < today;
                        const isSelected = selectedDate && isSameDay(d, selectedDate);
                        const isToday = isSameDay(d, today);
                        return (
                          <button key={i} type="button" disabled={disabled}
                            onClick={() => { setSelectedDate(d); setShowDatePicker(false); }}
                            style={{
                              aspectRatio: '1', borderRadius: 10, border: 'none',
                              background: isSelected ? 'var(--ink)' : 'transparent',
                              color: disabled ? 'var(--line-strong)' : isSelected ? 'var(--cream)' : 'var(--ink)',
                              fontFamily: 'Manrope', fontWeight: isToday ? 700 : 500, fontSize: 13,
                              cursor: disabled ? 'default' : 'pointer',
                            }}
                            onMouseEnter={(e) => { if (!disabled && !isSelected) e.currentTarget.style.background = '#F6F6F6'; }}
                            onMouseLeave={(e) => { if (!disabled && !isSelected) e.currentTarget.style.background = 'transparent'; }}>
                            {d.getDate()}
                          </button>
                        );
                      })}
                    </div>
                    {selectedDate && (
                      <button onClick={() => { setSelectedDate(null); setShowDatePicker(false); }} style={{
                        width: '100%', marginTop: 12, padding: '10px 14px', borderRadius: 12, border: 'none',
                        background: 'transparent', color: 'var(--orange)', fontFamily: 'Manrope', fontWeight: 600,
                        fontSize: 13, cursor: 'pointer', textAlign: 'left',
                      }}>
                        Clear date
                      </button>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8, marginBottom: 36 }} className="no-scrollbar">
          {CATEGORIES.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding: isMobile ? '48px 24px' : 80, borderRadius: 28, background: 'white', border: '1px solid var(--line)', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Manrope', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>No events in {selectedCity}</div>
            <div style={{ color: 'var(--muted)', fontSize: 16, marginBottom: 20 }}>Try another city or category.</div>
            <PillButton size="md" onClick={() => { setCat('All'); setSelectedCity('All Cities'); setSelectedDate(null); }}>Clear filters</PillButton>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 24 }}>
              {visibleEvents.map((e, i) => <EventCard key={e.id} e={e} i={i} onClick={() => startBooking(e)} />)}
            </div>
            {visibleCount < filtered.length && (
              <div style={{ textAlign: 'center', marginTop: 40 }}>
                <PillButton size="lg" dark onClick={() => setVisibleCount((v) => v + 6)}>View more events</PillButton>
              </div>
            )}
          </>
        )}
      </section>

      {/* Newsletter CTA */}
      <section style={{ maxWidth: 1440, margin: '72px auto 0', padding: '0 var(--container-pad)' }}>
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
