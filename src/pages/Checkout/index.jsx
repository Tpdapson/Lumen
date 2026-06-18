import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Ico from '../../icons/Ico';
import PillButton from '../../components/PillButton';
import { useBooking } from '../../context/BookingContext';
import useBreakpoint from '../../hooks/useBreakpoint';
import { currencyFor, formatPrice } from '../../utils/currency';

function Field({ label, value, onChange, placeholder }) {
  const [focus, setFocus] = useState(false);
  return (
    <label style={{ display: 'block' }}>
      <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: 6 }}>{label.toUpperCase()}</div>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{ width: '100%', padding: '14px 18px', borderRadius: 16, border: '1px solid ' + (focus ? 'var(--ink)' : 'var(--line-strong)'), background: 'white', fontSize: 15, outline: 'none', transition: 'all 0.2s', fontFamily: 'DM Sans' }} />
    </label>
  );
}

function AddonRow({ active, onClick, title, sub, price, img }) {
  return (
    <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 14, borderRadius: 20, border: '1px solid ' + (active ? 'var(--orange)' : 'var(--line-strong)'), background: active ? 'var(--orange-soft)' : 'white', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', width: '100%' }}>
      <img src={img} alt={title} style={{ width: 60, height: 60, borderRadius: 14, objectFit: 'cover' }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em' }}>{title}</div>
        <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 15, marginRight: 8 }}>{price}</div>
      <div style={{ width: 28, height: 28, borderRadius: '50%', border: '1.5px solid ' + (active ? 'var(--orange)' : 'var(--line-strong)'), background: active ? 'var(--orange)' : 'transparent', color: '#fff', display: 'grid', placeItems: 'center', transition: 'all 0.15s' }}>
        {active && <Ico.check />}
      </div>
    </button>
  );
}

function Row({ l, r }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: 'var(--muted)' }}>{l}</span>
      <span style={{ fontFamily: 'Manrope', fontWeight: 600 }}>{r}</span>
    </div>
  );
}

export default function Checkout() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { event, selectedSeats, checkoutData, setCheckoutData } = useBooking();
  const { isMobile, isTablet } = useBreakpoint();
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!event || event.id !== eventId || selectedSeats.length === 0) {
      navigate(`/events/${eventId}`, { replace: true });
    }
  }, [event, eventId, selectedSeats]);

  if (!event || selectedSeats.length === 0) return null;

  const form = checkoutData;
  function setForm(updater) {
    setCheckoutData((prev) => typeof updater === 'function' ? updater(prev) : updater);
  }

  const isNaira = currencyFor(event) === '₦';
  const dinnerPrice = isNaira ? 15000 : 45;
  const posterPrice = isNaira ? 5000 : 20;
  const afterpartyPrice = isNaira ? 8000 : 30;

  const subtotal = selectedSeats.reduce((s, x) => s + x.price, 0);
  const addonPrice = form.addons.includes('dinner') ? dinnerPrice * selectedSeats.length : 0;
  const fee = Math.round((subtotal + addonPrice) * 0.07);
  const total = subtotal + addonPrice + fee;

  function toggleAddon(id) {
    setForm((f) => ({ ...f, addons: f.addons.includes(id) ? f.addons.filter((a) => a !== id) : [...f.addons, id] }));
  }

  function handleSubmit() {
    setProcessing(true);
    setTimeout(() => navigate(`/events/${eventId}/confirm`), 1400);
  }

  const canSubmit = form.name.trim() && form.email.includes('@');

  return (
    <div className="page-enter">
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '32px var(--container-pad) 96px' }}>
        <Link to={`/events/${eventId}/seats`} style={{ textDecoration: 'none' }}>
          <PillButton size="sm" icon={<Ico.back />} iconLeft>Back</PillButton>
        </Link>

        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.4fr 1fr', gap: 48 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 10 }}>— STEP 2 OF 3</div>
            <h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.95, marginBottom: 40 }}>Almost yours.</h1>

            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 700, marginBottom: 16, letterSpacing: '-0.02em' }}>1. Who's going?</h3>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
                <Field label="Full name" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} placeholder="Jane Doe" />
                <Field label="Email for tickets" value={form.email} onChange={(v) => setForm((f) => ({ ...f, email: v }))} placeholder="jane@example.com" />
              </div>
            </div>

            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 700, marginBottom: 16, letterSpacing: '-0.02em' }}>2. Make it a night</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <AddonRow active={form.addons.includes('dinner')} onClick={() => toggleAddon('dinner')} title="Pre-show dinner" sub={`Cured fish, sourdough, preserved citrus · served 19:00`} price={`+${formatPrice(dinnerPrice, event)} × ${selectedSeats.length}`} img="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80&auto=format&fit=crop" />
                <AddonRow active={form.addons.includes('poster')} onClick={() => toggleAddon('poster')} title="Signed poster" sub="Limited run of 200 · collected at venue" price={`+${formatPrice(posterPrice, event)}`} img="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80&auto=format&fit=crop" />
                <AddonRow active={form.addons.includes('afterparty')} onClick={() => toggleAddon('afterparty')} title="Afterparty access" sub="Intimate set with the artist · until 02:00" price={`+${formatPrice(afterpartyPrice, event)}`} img="https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&q=80&auto=format&fit=crop" />
              </div>
            </div>

            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontFamily: 'Manrope', fontSize: 22, fontWeight: 700, marginBottom: 16, letterSpacing: '-0.02em' }}>3. Payment</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: 10, marginBottom: 16 }}>
                {['Card', 'Apple Pay', 'Google Pay'].map((p, i) => (
                  <button key={p} style={{ padding: '14px 16px', borderRadius: 16, border: '1px solid ' + (i === 0 ? 'var(--ink)' : 'var(--line-strong)'), background: i === 0 ? 'rgba(15,14,12,0.03)' : 'transparent', fontFamily: 'Manrope', fontWeight: 600, fontSize: 14, cursor: 'pointer', whiteSpace: 'nowrap' }}>{p}</button>
                ))}
              </div>
              <Field label="Card number" value={form.card} onChange={(v) => setForm((f) => ({ ...f, card: v.replace(/\D/g, '').slice(0, 19) }))} placeholder="1234 5678 9012 3456" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
                <Field label="Expiry" value={form.exp} onChange={(v) => setForm((f) => ({ ...f, exp: v.slice(0, 5) }))} placeholder="MM/YY" />
                <Field label="CVC" value={form.cvc} onChange={(v) => setForm((f) => ({ ...f, cvc: v.replace(/\D/g, '').slice(0, 4) }))} placeholder="123" />
              </div>
            </div>

            <div style={{ padding: 16, borderRadius: 16, background: 'var(--cream-2)', display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--muted)' }}>
              <Ico.lock /> Payments are encrypted end-to-end. Refundable up to 48 hours before showtime.
            </div>
          </div>

          <aside>
            <div style={{ position: isTablet ? 'static' : 'sticky', top: 96 }}>
              <div style={{ borderRadius: 28, background: 'white', border: '1px solid var(--line)', padding: isMobile ? 24 : 32, boxShadow: '0 20px 60px rgba(15,14,12,0.06)' }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid var(--line)' }}>
                  <img src={event.img} alt={event.title} style={{ width: 72, height: 72, borderRadius: 14, objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em', marginBottom: 2 }}>{event.title}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>{event.date} · {event.time}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>{event.venue}</div>
                  </div>
                </div>

                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 12 }}>SEATS</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {selectedSeats.map((s) => (
                    <span key={s.id} style={{ padding: '6px 10px', borderRadius: 10, background: 'var(--cream-2)', fontFamily: 'Manrope', fontWeight: 600, fontSize: 12 }}>{s.id} · {formatPrice(s.price, event)}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, marginBottom: 20 }}>
                  <Row l="Seats" r={formatPrice(subtotal, event)} />
                  {addonPrice > 0 && <Row l={`Dinner × ${selectedSeats.length}`} r={formatPrice(addonPrice, event)} />}
                  <Row l="Service fee" r={formatPrice(fee, event)} />
                </div>

                <div style={{ padding: 16, borderRadius: 16, background: 'var(--ink)', color: 'var(--cream)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
                  <span style={{ fontFamily: 'Manrope', fontSize: 15, fontWeight: 500 }}>Total</span>
                  <span style={{ fontFamily: 'Manrope', fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em' }}>{formatPrice(total, event)}</span>
                </div>

                <PillButton primary size="lg" disabled={!canSubmit || processing} onClick={handleSubmit}
                  icon={processing ? null : <Ico.lock />}
                  style={{ width: '100%', justifyContent: 'center' }}>
                  {processing ? 'Processing…' : `Pay ${formatPrice(total, event)}`}
                </PillButton>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
