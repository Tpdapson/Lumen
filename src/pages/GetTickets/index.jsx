import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import Chip from '../../components/Chip';
import EventCard from '../../components/EventCard';
import CitySelect from '../../components/CitySelect';
import Footer from '../../components/Footer';
import { EVENTS, CATEGORIES, CITIES, PRICE_RANGES, SORT_OPTIONS, TRENDING_IDS } from '../../data/events';
import { useBooking } from '../../context/BookingContext';
import { useCity } from '../../context/CityContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import heroBg from '../../assets/seminar 1.png';
import { formatPrice } from '../../utils/currency';
import { getThisWeekDays, isSameDay, addDays } from '../../utils/date';

const ALL_EVENTS = EVENTS;
const TRENDING = TRENDING_IDS.map((id) => ALL_EVENTS.find((e) => e.id === id)).filter(Boolean).map((e, i) => ({ ...e, tag: `#${i + 1} Trending` }));

function TrendingCard({ e, i, onSelect }) {
  const [hover, setHover] = useState(false);
  return (
    <Link to={`/events/${e.id}`} onClick={() => onSelect(e)} className="float-in"
      style={{ animationDelay: (i * 80) + 'ms', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{ borderRadius: 28, overflow: 'hidden', position: 'relative', aspectRatio: '3/2', background: `linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.7)), url(${e.img}) center/cover`, color: 'white', cursor: 'pointer' }}>
        <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', gap: 6 }}>
          <Tag bg="var(--orange)" color="#fff"><Ico.fire style={{ width: 12, height: 12 }} /> {e.tag}</Tag>
          <Tag bg="rgba(255,255,255,0.15)" color="#fff">{e.category}</Tag>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24 }}>
          <h3 style={{ fontFamily: 'Manrope', fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 6 }}>{e.title}</h3>
          <div style={{ opacity: 0.85, fontSize: 14, fontFamily: 'Manrope' }}>{e.date} · {e.city} · from {formatPrice(e.price, e)}</div>
        </div>
        <div style={{ position: 'absolute', bottom: 20, right: 20, width: 48, height: 48, borderRadius: '50%', background: hover ? 'var(--orange)' : 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', color: '#fff', display: 'grid', placeItems: 'center', transition: 'all 0.25s', transform: hover ? 'rotate(-45deg)' : 'rotate(0)' }}>
          <Ico.arrow />
        </div>
      </div>
    </Link>
  );
}

function ListRow({ e, i, onSelect }) {
  const [hover, setHover] = useState(false);
  const { isMobile } = useBreakpoint();
  return (
    <Link to={`/events/${e.id}`} onClick={() => onSelect(e)} className="float-in"
      style={{ animationDelay: (i * 50) + 'ms', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '64px 1fr' : '100px 1fr auto',
        gap: isMobile ? 14 : 24, alignItems: 'center', padding: isMobile ? '12px 14px' : '16px 24px', borderRadius: 20,
        background: hover ? 'white' : 'transparent', border: '1px solid ' + (hover ? 'var(--line-strong)' : 'var(--line)'),
        transition: 'all 0.2s', cursor: 'pointer', boxShadow: hover ? '0 6px 24px rgba(15,14,12,0.04)' : 'none',
      }}>
        <div style={{ borderRadius: 14, overflow: 'hidden', aspectRatio: '1' }}>
          <img src={e.img} alt={e.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
            <h3 style={{ fontFamily: 'Manrope', fontSize: isMobile ? 16 : 20, fontWeight: 700, letterSpacing: '-0.02em' }}>{e.title}</h3>
            {!isMobile && <Tag bg="var(--cream-2)">{e.category}</Tag>}
          </div>
          <div style={{ display: 'flex', gap: 16, color: 'var(--muted)', fontSize: 13, fontFamily: 'Manrope', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.cal /> {e.date}</span>
            {!isMobile && <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.clock /> {e.time}</span>}
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Ico.pin /> {e.city}</span>
          </div>
          {isMobile && (
            <div style={{ fontFamily: 'Manrope', fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 8 }}>{formatPrice(e.price, e)}</div>
          )}
        </div>
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>{formatPrice(e.price, e)}</div>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: hover ? 'var(--orange)' : 'var(--cream-2)', color: hover ? '#fff' : 'var(--ink)', display: 'grid', placeItems: 'center', transition: 'all 0.25s', transform: hover ? 'rotate(-45deg)' : 'rotate(0)' }}>
              <Ico.arrow />
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

function matchesQuery(e, q) {
  if (!q) return true;
  const needle = q.toLowerCase().trim();
  return [e.title, e.subtitle, e.artist, e.category, e.city, e.venue]
    .filter(Boolean)
    .some((field) => field.toLowerCase().includes(needle));
}

function parseEventDate(dateStr) {
  const now = new Date();
  let d = new Date(`${dateStr}, ${now.getFullYear()}`);
  if (d < addDays(now, -3)) d = new Date(`${dateStr}, ${now.getFullYear() + 1}`);
  return d;
}

function isThisWeekend(e) {
  const days = getThisWeekDays();
  const eventDate = parseEventDate(e.date);
  return isSameDay(eventDate, days[5].date) || isSameDay(eventDate, days[6].date);
}

export default function GetTickets() {
  const { startBooking } = useBooking();
  const { selectedCity, setSelectedCity } = useCity();
  const { isMobile, isTablet } = useBreakpoint();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [priceRange, setPriceRange] = useState('Any price');
  const [sort, setSort] = useState('Recommended');
  const [view, setView] = useState('grid');
  const [searchFocused, setSearchFocused] = useState(false);
  const [weekendOnly, setWeekendOnly] = useState(false);
  const resultsRef = useRef(null);

  const filtered = ALL_EVENTS.filter((e) => {
    if (cat !== 'All' && e.category !== cat) return false;
    if (selectedCity !== 'All Cities' && e.city !== selectedCity) return false;
    if (!matchesQuery(e, query)) return false;
    if (priceRange === 'Under $50' && e.price >= 50) return false;
    if (priceRange === '$50 — $100' && (e.price < 50 || e.price > 100)) return false;
    if (priceRange === '$100 — $200' && (e.price < 100 || e.price > 200)) return false;
    if (priceRange === 'Over $200' && e.price <= 200) return false;
    if (weekendOnly && !isThisWeekend(e)) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'Price: Low → High') return a.price - b.price;
    if (sort === 'Price: High → Low') return b.price - a.price;
    return 0;
  });

  function scrollToResults() {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleSearchSubmit(evt) {
    evt.preventDefault();
    scrollToResults();
  }

  function handleQuickLink(q) {
    setQuery('');
    if (q === 'Concerts') setCat('Live music');
    else if (q === 'This weekend') setWeekendOnly(true);
    else if (q === 'Under $50') setPriceRange('Under $50');
    else if (q === 'Workshops') setCat('Workshop');
    scrollToResults();
  }

  return (
    <div className="page-enter">
      {/* Search Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', background: `linear-gradient(180deg, rgba(15,14,12,0.35), rgba(15,14,12,0.5)), url(${heroBg}) center/cover`, color: 'var(--cream)', padding: isMobile ? '56px 0 48px' : '80px 0 72px' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 var(--container-pad)', position: 'relative', textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.2em', marginBottom: 20 }}>— FIND YOUR NEXT EXPERIENCE</div>
          <h1 style={{ fontSize: 'clamp(40px, 8vw, 88px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.9, marginBottom: 40 }}>Get tickets.</h1>

          <form onSubmit={handleSearchSubmit} style={{ maxWidth: 720, margin: '0 auto', display: 'flex', gap: 0, borderRadius: 999, overflow: 'hidden', background: 'rgba(255,255,255,0.08)', border: `1px solid rgba(255,255,255,${searchFocused ? '0.3' : '0.12'})`, transition: 'all 0.25s', boxShadow: searchFocused ? '0 0 0 4px rgba(255,91,31,0.2)' : 'none' }}>
            <div style={{ padding: isMobile ? '0 12px' : '0 20px', display: 'grid', placeItems: 'center', color: 'rgba(255,255,255,0.5)' }}><Ico.search /></div>
            <input value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
              placeholder={isMobile ? 'Search events…' : 'Search events, venues, cities…'}
              style={{ flex: 1, padding: '16px 0', background: 'transparent', border: 'none', outline: 'none', color: 'var(--cream)', fontSize: isMobile ? 15 : 18, fontFamily: 'DM Sans', minWidth: 0 }} />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search"
                style={{ display: 'grid', placeItems: 'center', padding: '0 14px', background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            )}
            <button type="submit" style={{ margin: 6, padding: isMobile ? '12px 16px' : '14px 28px', borderRadius: 999, background: 'var(--orange)', color: '#fff', border: 'none', fontFamily: 'Manrope', fontWeight: 600, fontSize: isMobile ? 13 : 15, cursor: 'pointer', flexShrink: 0 }}>Search</button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
            {['Concerts', 'This weekend', 'Under $50', 'Workshops'].map((q) => (
              <button key={q} onClick={() => handleQuickLink(q)} style={{ flexShrink: 0, padding: '8px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.75)', fontFamily: 'Manrope', fontWeight: 500, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{q}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '56px var(--container-pad) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 10 }}>— RIGHT NOW</div>
            <h2 style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1 }}>Trending tickets</h2>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 20 }}>
          {TRENDING.map((e, i) => <TrendingCard key={e.id} e={e} i={i} onSelect={startBooking} />)}
        </div>
      </section>

      {/* Filters + Results */}
      <section ref={resultsRef} style={{ maxWidth: 1440, margin: '0 auto', padding: '72px var(--container-pad) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 10 }}>{query ? '— SEARCH RESULTS' : '— ALL EVENTS'}</div>
            <h2 style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1 }}>
              {query ? (
                <>Results for <span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}>"{query}"</span><span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}> ({sorted.length})</span></>
              ) : (
                <>Browse all<span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}> ({sorted.length})</span></>
              )}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 0, borderRadius: 14, overflow: 'hidden', border: '1px solid var(--line-strong)' }}>
              {['grid', 'list'].map((v) => (
                <button key={v} onClick={() => setView(v)} style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', background: view === v ? 'var(--ink)' : 'transparent', color: view === v ? 'var(--cream)' : 'var(--ink)', border: 'none', cursor: 'pointer' }}>
                  {v === 'grid' ? <Ico.grid /> : <Ico.filter />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }} className="no-scrollbar">
            {CATEGORIES.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}
          </div>
          <div style={{ display: 'flex', gap: 8, marginLeft: isMobile ? 0 : 'auto', overflowX: 'auto', flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
            <CitySelect value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} options={CITIES} size="sm" />
            <CitySelect value={priceRange} onChange={(e) => setPriceRange(e.target.value)} options={PRICE_RANGES} size="sm" />
            <CitySelect value={sort} onChange={(e) => setSort(e.target.value)} options={SORT_OPTIONS} size="sm" />
          </div>
        </div>

        {sorted.length === 0 ? (
          <div style={{ padding: isMobile ? '48px 24px' : 80, borderRadius: 28, background: 'white', border: '1px solid var(--line)', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Manrope', fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
              {query ? `No events match "${query}"` : 'No events found'}
            </div>
            <div style={{ color: 'var(--muted)', fontSize: 16, marginBottom: 20 }}>Try adjusting your filters or search term.</div>
            <PillButton size="md" onClick={() => { setCat('All'); setSelectedCity('All Cities'); setQuery(''); setPriceRange('Any price'); setWeekendOnly(false); }}>Clear all filters</PillButton>
          </div>
        ) : view === 'grid' ? (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 24 }}>
            {sorted.map((e, i) => <EventCard key={e.id} e={e} i={i} onClick={() => startBooking(e)} />)}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {sorted.map((e, i) => <ListRow key={e.id} e={e} i={i} onSelect={startBooking} />)}
          </div>
        )}

        {sorted.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <PillButton size="lg" dark icon={<Ico.arrow />}>Load more events</PillButton>
          </div>
        )}
      </section>

      {/* Alert CTA */}
      <section style={{ maxWidth: 1440, margin: '96px auto 0', padding: '0 var(--container-pad)' }}>
        <div style={{ borderRadius: 32, background: 'var(--ink)', color: 'var(--cream)', padding: isMobile ? 32 : 64, display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.3fr 1fr', gap: isMobile ? 32 : 48, alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at bottom right, rgba(255,91,31,0.25), transparent 55%)' }} />
          <div style={{ position: 'relative' }}>
            <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 16 }}>— NEVER MISS OUT</div>
            <h2 style={{ fontSize: 52, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 20 }}>Set alerts for<br />events you'll love.</h2>
            <p style={{ fontSize: 17, opacity: 0.65, lineHeight: 1.5, maxWidth: 440, marginBottom: 28 }}>Tell us what you're into and we'll notify you the moment matching events go live — before they sell out.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <PillButton primary size="lg" icon={<Ico.zap />}>Create an alert</PillButton>
              <PillButton size="lg" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--cream)', border: '1px solid rgba(255,255,255,0.15)' }}>How alerts work</PillButton>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            {['Live music in Berlin', 'Dining under $100', 'Workshops this weekend'].map((alert, i) => (
              <div key={i} style={{ padding: '18px 24px', borderRadius: 20, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--orange)', display: 'grid', placeItems: 'center', color: '#fff' }}><Ico.zap /></div>
                  <div>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 15 }}>{alert}</div>
                    <div style={{ fontSize: 12, opacity: 0.5 }}>Notify me instantly</div>
                  </div>
                </div>
                <div style={{ width: 40, height: 22, borderRadius: 11, background: 'var(--orange)', position: 'relative', cursor: 'pointer' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 2, right: 2 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
