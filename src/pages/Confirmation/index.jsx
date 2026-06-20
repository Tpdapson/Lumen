import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import { useBooking } from '../../context/BookingContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { shareLink } from '../../utils/share';

export default function Confirmation() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { event, selectedSeats, resetBooking } = useBooking();
  const { isMobile } = useBreakpoint();
  const [copied, setCopied] = useState(false);

  const ref = useMemo(() => 'LMN-' + Math.floor(Math.random() * 900000 + 100000), []);

  useEffect(() => {
    if (!event || event.id !== eventId) {
      navigate('/', { replace: true });
    }
  }, [event, eventId]);

  if (!event) return null;

  function handleHome() {
    resetBooking();
    navigate('/');
  }

  async function handleShare() {
    const result = await shareLink({ title: event.title, text: `I'm going to ${event.title}!` });
    if (result === 'copied') {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  const seats = selectedSeats.length > 0 ? selectedSeats : [{ id: 'B4', price: event.price }, { id: 'B5', price: event.price }];

  return (
    <div className="page-enter">
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '32px var(--container-pad) 96px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="fade-blur" style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--orange)', margin: '0 auto 28px', display: 'grid', placeItems: 'center', color: '#fff', boxShadow: '0 20px 60px rgba(255,91,31,0.35)' }}>
            <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
          </div>
          <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.2em', marginBottom: 14 }}>— CONFIRMED · {ref}</div>
          <h1 style={{ fontSize: 'clamp(40px, 8vw, 88px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.92, marginBottom: 20 }}>See you there.</h1>
          <p style={{ fontSize: 19, color: 'var(--muted)', maxWidth: 520, margin: '0 auto', lineHeight: 1.5 }}>
            Your tickets are on their way. We've sent a copy to your inbox and added the event to your Lumen wallet.
          </p>
        </div>

        {/* Ticket */}
        <div style={{ maxWidth: 720, margin: '0 auto', borderRadius: 32, background: 'var(--ink)', color: 'var(--cream)', overflow: 'hidden', position: 'relative', boxShadow: '0 40px 80px rgba(15,14,12,0.18)' }}>
          {!isMobile && <div style={{ position: 'absolute', left: '66%', top: 0, bottom: 0, width: 0, borderLeft: '2px dashed rgba(255,255,255,0.15)' }} />}
          {isMobile && <div style={{ position: 'absolute', left: 0, right: 0, top: '62%', height: 0, borderTop: '2px dashed rgba(255,255,255,0.15)' }} />}
          {[-1, 1].map((d) => (
            isMobile
              ? <div key={d} style={{ position: 'absolute', top: '62%', transform: 'translateY(-50%)', [d < 0 ? 'left' : 'right']: -16, width: 32, height: 32, borderRadius: '50%', background: 'var(--cream)' }} />
              : <div key={d} style={{ position: 'absolute', left: '66%', transform: 'translateX(-50%)', [d < 0 ? 'top' : 'bottom']: -16, width: 32, height: 32, borderRadius: '50%', background: 'var(--cream)' }} />
          ))}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr' }}>
            <div style={{ padding: isMobile ? 24 : 40, position: 'relative' }}>
              <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', height: isMobile ? 180 : 220, marginBottom: 24 }}>
                <img src={event.img} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: 14, left: 14 }}>
                  <Tag bg="rgba(255,91,31,0.95)" color="#fff">{event.category}</Tag>
                </div>
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{event.title}</h2>
              <div style={{ opacity: 0.7, fontSize: 15, fontFamily: 'Manrope', marginBottom: 24 }}>{event.artist}</div>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : '1fr 1fr 1fr', gap: 20 }}>
                {[['Date', event.date], ['Time', event.time], ['Venue', event.venue]].map(([k, v]) => (
                  <div key={k}>
                    <div className="mono" style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.15em', marginBottom: 6 }}>{k.toUpperCase()}</div>
                    <div style={{ fontFamily: 'Manrope', fontSize: 15, fontWeight: 600 }}>{v}</div>
                  </div>
                ))}
              </div>

              <div style={{ margin: '24px 0', height: 1, background: 'rgba(255,255,255,0.1)' }} />

              <div>
                <div className="mono" style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.15em', marginBottom: 8 }}>SEATS ({seats.length})</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {seats.map((s) => (
                    <span key={s.id} style={{ padding: '6px 12px', borderRadius: 10, background: 'var(--orange)', color: '#fff', fontFamily: 'Manrope', fontWeight: 700, fontSize: 12 }}>{s.id}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ padding: isMobile ? '24px 24px 28px' : 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ maxWidth: isMobile ? 180 : 'none', margin: isMobile ? '0 auto' : 0 }}>
                <div style={{ width: '100%', aspectRatio: '1', background: 'white', borderRadius: 16, padding: 12, marginBottom: 14 }}>
                  <svg viewBox="0 0 29 29" width="100%" height="100%" shapeRendering="crispEdges">
                    {Array.from({ length: 29 }).map((_, y) =>
                      Array.from({ length: 29 }).map((_, x) => {
                        const hash = (x * 31 + y * 17 + x * y) % 97;
                        const onBit = hash % 3 === 0 || (x + y) % 5 === 0;
                        const corner = (cx, cy) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7;
                        const cornerInner = (cx, cy) => x >= cx + 2 && x < cx + 5 && y >= cy + 2 && y < cy + 5;
                        if (corner(0, 0) || corner(22, 0) || corner(0, 22)) {
                          const isEdge = x === 0 || y === 0 || x === 6 || y === 6 || x === 22 || x === 28 || y === 22 || y === 28;
                          const inner = cornerInner(0, 0) || cornerInner(22, 0) || cornerInner(0, 22);
                          if (isEdge || inner) return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0F0E0C" />;
                          return null;
                        }
                        return onBit ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0F0E0C" /> : null;
                      })
                    )}
                  </svg>
                </div>
                <div className="mono" style={{ fontSize: 10, opacity: 0.5, letterSpacing: '0.2em', textAlign: 'center' }}>SCAN AT DOOR</div>
              </div>

              <div style={{ textAlign: 'center', marginTop: 20 }}>
                <div className="mono" style={{ fontSize: 9, opacity: 0.5, letterSpacing: '0.2em', marginBottom: 4 }}>REF</div>
                <div className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{ref}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 40, flexWrap: 'wrap' }}>
          <PillButton size="md" icon={<Ico.cal />}>Add to calendar</PillButton>
          <PillButton size="md" icon={<Ico.share />} onClick={handleShare}>
            {copied ? 'Copied!' : 'Share with a friend'}
          </PillButton>
          <PillButton size="md" dark onClick={handleHome} icon={<Ico.arrow />}>Discover more events</PillButton>
        </div>

        <div style={{ marginTop: 80, display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 16 }}>
          {[['01', 'Check your inbox', 'Your tickets and a calendar invite are on their way.'], ['02', 'Arrive 45 min early', 'Doors open at 20:15. Phones surrendered at check-in.'], ['03', 'Bring ID', 'Match the name on the booking. Just this once.']].map(([n, t, d]) => (
            <div key={n} style={{ padding: 24, borderRadius: 24, background: 'white', border: '1px solid var(--line)' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 10 }}>{n}</div>
              <div style={{ fontFamily: 'Manrope', fontSize: 19, fontWeight: 700, marginBottom: 8, letterSpacing: '-0.02em' }}>{t}</div>
              <div style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.5 }}>{d}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
