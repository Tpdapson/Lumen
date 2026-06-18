import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Ico from '../../icons/Ico';
import PillButton from '../../components/PillButton';
import { CATEGORIES, CITIES } from '../../data/events';
import useBreakpoint from '../../hooks/useBreakpoint';
import { currencyFor } from '../../utils/currency';

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontFamily: 'Manrope', fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 7 }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '14px 16px', borderRadius: 14,
  border: '1.5px solid var(--line-strong)', background: '#F9F8F6',
  fontSize: 15, fontFamily: 'DM Sans', color: 'var(--ink)',
  outline: 'none', boxSizing: 'border-box',
};

export default function HostCreateEvent() {
  const navigate = useNavigate();
  const { isMobile } = useBreakpoint();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '', category: CATEGORIES[1], city: CITIES[1], venue: '',
    date: '', time: '', price: '', description: '',
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.venue || !form.date || !form.price) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="page-enter">
        <section style={{ maxWidth: 720, margin: '0 auto', padding: '96px var(--container-pad) 120px', textAlign: 'center' }}>
          <div className="fade-blur" style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--orange)', margin: '0 auto 28px', display: 'grid', placeItems: 'center', color: '#fff', boxShadow: '0 20px 60px rgba(255,91,31,0.35)' }}>
            <Ico.check style={{ width: 44, height: 44 }} />
          </div>
          <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.2em', marginBottom: 14 }}>— SUBMITTED FOR REVIEW</div>
          <h1 style={{ fontSize: 'clamp(36px, 7vw, 64px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.95, marginBottom: 20 }}>{form.title} is in.</h1>
          <p style={{ fontSize: 18, color: 'var(--muted)', maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.5 }}>
            We're reviewing your listing now — most events go live within a few hours. We'll email you the moment it's published.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <PillButton dark size="lg" icon={<Ico.back />} iconLeft onClick={() => navigate('/host')}>Back to host page</PillButton>
            <PillButton size="lg" onClick={() => navigate('/')}>Discover events</PillButton>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <section style={{ maxWidth: 720, margin: '0 auto', padding: '56px var(--container-pad) 120px' }}>
        <div style={{ marginBottom: 40 }}>
          <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 16 }}>— LIST YOUR EVENT</div>
          <h1 style={{ fontSize: 'clamp(36px, 7vw, 64px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.92, marginBottom: 16 }}>Tell us about<br />your event.</h1>
          <p style={{ fontSize: 17, color: 'var(--muted)', lineHeight: 1.5 }}>Takes about two minutes. You can edit everything later from your host dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Field label="Event title">
            <input style={inputStyle} value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="Midnight Bloom" />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 20 }}>
            <Field label="Category">
              <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.category} onChange={(e) => update('category', e.target.value)}>
                {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="City">
              <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.city} onChange={(e) => update('city', e.target.value)}>
                {CITIES.filter((c) => c !== 'All Cities').map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Venue">
            <input style={inputStyle} value={form.venue} onChange={(e) => update('venue', e.target.value)} placeholder="Funkhaus Saal 1" />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr', gap: 20 }}>
            <Field label="Date">
              <input type="date" style={inputStyle} value={form.date} onChange={(e) => update('date', e.target.value)} />
            </Field>
            <Field label="Time">
              <input type="time" style={inputStyle} value={form.time} onChange={(e) => update('time', e.target.value)} />
            </Field>
            <Field label={`Price (${currencyFor({ city: form.city })})`}>
              <input type="number" min="0" style={inputStyle} value={form.price} onChange={(e) => update('price', e.target.value)} placeholder="45" />
            </Field>
          </div>

          <Field label="Description">
            <textarea rows={5} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'DM Sans' }} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="What makes this event worth showing up for?" />
          </Field>

          {error && (
            <div style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(229,56,42,0.07)', border: '1px solid rgba(229,56,42,0.15)', color: '#C0392B', fontSize: 13, fontFamily: 'Manrope' }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
            <PillButton primary size="lg" icon={<Ico.arrow />}>Submit for review</PillButton>
            <PillButton size="lg" onClick={(e) => { e.preventDefault(); navigate('/host'); }}>Cancel</PillButton>
          </div>
        </form>
      </section>
    </div>
  );
}
