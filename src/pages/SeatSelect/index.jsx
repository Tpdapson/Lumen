import { useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Ico from '../../icons/Ico';
import PillButton from '../../components/PillButton';
import { useBooking } from '../../context/BookingContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { formatPrice } from '../../utils/currency';

export default function SeatSelect() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { event, selectedSeats, setSelectedSeats } = useBooking();
  const { isMobile, isTablet } = useBreakpoint();

  useEffect(() => {
    if (!event || event.id !== eventId) {
      navigate(`/events/${eventId}`, { replace: true });
    }
  }, [event, eventId]);

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 14;

  const taken = useMemo(() => {
    const set = new Set();
    const seeds = [3, 7, 11, 19, 23, 31, 41, 47, 53, 59, 67, 71, 79, 83];
    seeds.forEach((s) => set.add(s % (rows.length * seatsPerRow)));
    for (let i = 0; i < 16; i++) set.add((i * 13 + 5) % (rows.length * seatsPerRow));
    return set;
  }, []);

  const seatSize = isMobile ? 26 : 32;
  const seatGap = isMobile ? 4 : 6;
  const seatFont = isMobile ? 8 : 9;
  const rowLabelWidth = isMobile ? 16 : 20;

  const tierFor = (rIdx) => rIdx < 2 ? 'Front' : rIdx < 5 ? 'Main' : 'Rear';
  const priceFor = (rIdx) => rIdx < 2 ? Math.round(event.price * 1.4) : rIdx < 5 ? event.price : Math.round(event.price * 0.75);

  function toggle(id, rIdx) {
    setSelectedSeats((prev) => {
      if (prev.find((s) => s.id === id)) return prev.filter((s) => s.id !== id);
      if (prev.length >= 8) return prev;
      return [...prev, { id, price: priceFor(rIdx), tier: tierFor(rIdx), label: id }];
    });
  }

  if (!event) return null;

  const total = selectedSeats.reduce((s, x) => s + x.price, 0);
  const fee = selectedSeats.length ? Math.round(total * 0.07) : 0;

  return (
    <div className="page-enter">
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '32px var(--container-pad) 48px' }}>
        <Link to={`/events/${eventId}`} style={{ textDecoration: 'none' }}>
          <PillButton size="sm" icon={<Ico.back />} iconLeft>Back</PillButton>
        </Link>

        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.6fr 1fr', gap: 40 }}>
          <div style={{ minWidth: 0 }}>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 10 }}>— STEP 1 OF 3</div>
            <h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.95, marginBottom: 12 }}>Pick your seats.</h1>
            <p style={{ fontSize: 17, color: 'var(--muted)', maxWidth: 560, marginBottom: 40, lineHeight: 1.5 }}>
              Tap a seat to claim it. Selections release after 8 minutes of inactivity.
            </p>

            <div style={{ display: 'flex', gap: 20, marginBottom: 28, flexWrap: 'wrap' }}>
              {[['Available', 'white', '1px solid var(--line-strong)'], ['Selected', 'var(--orange)', 'none'], ['Taken', 'var(--line-strong)', 'none'], ['Front tier', 'var(--ink)', 'none']].map(([l, bg, b]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: 6, background: bg, border: b }} />
                  <span style={{ fontSize: 13, fontFamily: 'Manrope', fontWeight: 500 }}>{l}</span>
                </div>
              ))}
            </div>

            <div style={{ borderRadius: isMobile ? 20 : 28, background: 'white', border: '1px solid var(--line)', padding: isMobile ? '20px 0' : 40, boxShadow: '0 8px 40px rgba(15,14,12,0.04)' }}>
              <div style={{ margin: isMobile ? '0 16px 24px' : '0 auto 32px', maxWidth: 600, padding: '16px 0', background: 'linear-gradient(180deg, var(--ink), var(--ink-2))', borderRadius: '200px 200px 12px 12px', color: 'var(--cream)', textAlign: 'center', fontFamily: 'Manrope', fontWeight: 600, fontSize: 13, letterSpacing: '0.2em' }}>STAGE</div>

              <div className="seat-scroll" style={{ overflowX: 'auto', padding: isMobile ? '0 16px 12px' : '0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 5 : 8, alignItems: 'center', width: 'fit-content', margin: '0 auto' }}>
                  {rows.map((r, rIdx) => (
                    <div key={r} style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 6 : 8 }}>
                      <div style={{ width: rowLabelWidth, fontFamily: 'Manrope', fontWeight: 600, fontSize: 12, color: 'var(--muted)' }}>{r}</div>
                      <div style={{ display: 'flex', gap: seatGap }}>
                        {Array.from({ length: seatsPerRow }).map((_, sIdx) => {
                          const flat = rIdx * seatsPerRow + sIdx;
                          const id = `${r}${sIdx + 1}`;
                          const isTaken = taken.has(flat);
                          const isSel = !!selectedSeats.find((s) => s.id === id);
                          const isPrem = rIdx < 2;
                          let bg = isPrem ? 'var(--ink)' : 'white';
                          let border = isPrem ? 'none' : '1px solid var(--line-strong)';
                          let color = isPrem ? 'var(--cream)' : 'var(--ink)';
                          if (isTaken) { bg = 'var(--line-strong)'; border = 'none'; color = 'transparent'; }
                          if (isSel) { bg = 'var(--orange)'; border = 'none'; color = '#fff'; }
                          return (
                            <button key={id} disabled={isTaken} onClick={() => toggle(id, rIdx)} style={{
                              width: seatSize, height: seatSize, borderRadius: 9, flexShrink: 0,
                              background: bg, border, color, cursor: isTaken ? 'not-allowed' : 'pointer',
                              fontSize: seatFont, fontFamily: 'Manrope', fontWeight: 600,
                              transition: 'all 0.15s', transform: isSel ? 'scale(1.08)' : 'scale(1)',
                            }}>
                              {sIdx + 1}
                            </button>
                          );
                        })}
                      </div>
                      <div style={{ width: rowLabelWidth }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside style={{ minWidth: 0 }}>
            <div style={{ position: isTablet ? 'static' : 'sticky', top: 96 }}>
              <div style={{ borderRadius: isMobile ? 20 : 28, background: 'var(--ink)', color: 'var(--cream)', padding: isMobile ? 20 : 32, overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', right: -60, bottom: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, var(--orange), transparent 70%)', opacity: 0.35 }} />
                <div style={{ position: 'relative' }}>
                  <div className="mono" style={{ fontSize: 11, opacity: 0.5, letterSpacing: '0.15em', marginBottom: 8 }}>YOUR ORDER</div>
                  <div style={{ fontFamily: 'Manrope', fontSize: isMobile ? 22 : 28, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 4, wordBreak: 'break-word' }}>{event.title}</div>
                  <div style={{ opacity: 0.6, fontSize: isMobile ? 13 : 14, lineHeight: 1.5 }}>{event.date} · {event.time} · {event.venue}</div>

                  <div style={{ margin: '24px 0', height: 1, background: 'rgba(255,255,255,0.1)' }} />

                  <div className="mono" style={{ fontSize: 11, opacity: 0.5, letterSpacing: '0.15em', marginBottom: 12 }}>SEATS ({selectedSeats.length})</div>
                  {selectedSeats.length === 0 && <div style={{ fontSize: 14, opacity: 0.5, fontStyle: 'italic' }}>No seats selected yet</div>}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 180, overflowY: 'auto' }}>
                    {selectedSeats.map((s) => (
                      <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(255,255,255,0.06)', borderRadius: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--orange)', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'Manrope', fontWeight: 700, fontSize: 11 }}>{s.id}</div>
                          <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 13 }}>Row {s.id[0]} · {s.tier}</div>
                        </div>
                        <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 14 }}>{formatPrice(s.price, event)}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ margin: '24px 0', height: 1, background: 'rgba(255,255,255,0.1)' }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6, opacity: 0.6 }}>
                    <span>Subtotal</span><span>{formatPrice(total, event)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 16, opacity: 0.6 }}>
                    <span>Service fee</span><span>{formatPrice(fee, event)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 24 }}>
                    <span style={{ fontFamily: 'Manrope', fontSize: 18, fontWeight: 600, flexShrink: 0 }}>Total</span>
                    <span style={{ fontFamily: 'Manrope', fontSize: isMobile ? 28 : 36, fontWeight: 800, letterSpacing: '-0.03em', textAlign: 'right' }}>{formatPrice(total + fee, event)}</span>
                  </div>

                  <PillButton primary size="lg" icon={<Ico.arrow />} disabled={selectedSeats.length === 0}
                    onClick={() => navigate(`/events/${eventId}/checkout`)}
                    style={{ width: '100%', justifyContent: 'center' }}>
                    Continue to checkout
                  </PillButton>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
