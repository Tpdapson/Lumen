import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Ico from '../../icons/Ico';
import Tag from '../../components/Tag';
import PillButton from '../../components/PillButton';
import Footer from '../../components/Footer';
import useBreakpoint from '../../hooks/useBreakpoint';
import ctaBg from '../../assets/seminar 1.png';

function FeatureCard({ title, desc, icon }) {
  const [hover, setHover] = useState(false);
  return (
    <div style={{ padding: 32, borderRadius: 24, background: hover ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', transition: 'background 0.2s' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--orange)', color: '#fff', display: 'grid', placeItems: 'center', marginBottom: 18 }}>{icon}</div>
      <h4 style={{ fontFamily: 'Manrope', fontSize: 20, fontWeight: 700, marginBottom: 8, letterSpacing: '-0.01em' }}>{title}</h4>
      <p style={{ fontSize: 15, lineHeight: 1.5, opacity: 0.65, margin: 0 }}>{desc}</p>
    </div>
  );
}

export default function Host() {
  const { isMobile, isTablet } = useBreakpoint();
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    { num: '01', title: 'Create your event', desc: 'Upload imagery, set your tiers, choose a date. Our editor handles the rest — no design skills required.', img: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&q=80&auto=format&fit=crop', icon: <Ico.plus /> },
    { num: '02', title: 'Reach the right crowd', desc: 'We surface your event to a curated audience based on taste, location, and past behaviour. No ad spend needed.', img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80&auto=format&fit=crop', icon: <Ico.globe /> },
    { num: '03', title: 'Sell and track live', desc: 'Real-time revenue, attendee analytics, waitlists, and instant payouts. All from your host dashboard.', img: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=800&q=80&auto=format&fit=crop', icon: <Ico.chart /> },
  ];

  const features = [
    ['Custom pages', 'Branded event pages with zero code. Your imagery, your story, your tone.', <Ico.grid />],
    ['Tiered pricing', 'Early bird, GA, VIP — create as many tiers as you want with flexible limits.', <Ico.ticket />],
    ['Instant payouts', 'Get paid within 24 hours of your event. No lock-in, no minimums.', <Ico.zap />],
    ['Real-time analytics', 'See ticket velocity, demographics, and revenue second by second.', <Ico.chart />],
    ['Waitlists & alerts', 'Auto-convert cancellations into sales. Never leave revenue on the table.', <Ico.fire />],
    ['Guest management', 'Check-in app, QR validation, attendee messaging — all included.', <Ico.user />],
  ];

  const tiers = [
    { plan: 'Starter', price: 'Free', priceSub: '+ 4% per ticket', features: ['Up to 500 tickets', 'Basic analytics', 'Email support', 'Standard payout'], cta: false },
    { plan: 'Pro', price: '$29', priceSub: '/month + 2.5% per ticket', features: ['Unlimited tickets', 'Live analytics dashboard', 'Priority support', 'Instant payout', 'Custom branding', 'Waitlist automation'], cta: true },
    { plan: 'Enterprise', price: 'Custom', priceSub: 'For 5,000+ events/year', features: ['Dedicated account manager', 'API access', 'White-label option', 'Custom SLAs', 'Multi-event dashboard'], cta: false },
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '72px var(--container-pad) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.2fr 1fr', gap: isMobile ? 40 : 56, alignItems: 'center', minHeight: isTablet ? 'auto' : 580 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 20 }}>— FOR HOSTS & ORGANIZERS</div>
            <h1 style={{ fontSize: 'clamp(44px, 8vw, 96px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.88, marginBottom: 28 }}>Your event.<br /><span style={{ color: 'var(--orange)' }}>Our stage.</span></h1>
            <p style={{ fontSize: 'clamp(17px, 2.2vw, 20px)', lineHeight: 1.55, color: 'var(--muted)', maxWidth: 520, marginBottom: 40 }}>From intimate dinners to stadium shows — Lumen gives you world-class ticketing, real-time analytics, and a curated audience that actually shows up.</p>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <PillButton primary size="lg" icon={<Ico.arrow />} onClick={() => navigate('/host/create')}>Start listing — it's free</PillButton>
            </div>
            <div style={{ display: 'flex', gap: 32, marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--line)', flexWrap: 'wrap' }}>
              {[['24k+', 'Events hosted'], ['$18M', 'Revenue for hosts'], ['98%', 'Show-up rate']].map(([n, l]) => (
                <div key={n}>
                  <div style={{ fontFamily: 'Manrope', fontSize: 40, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>{n}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4, fontFamily: 'Manrope' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {!isMobile && (
            <div style={{ position: 'relative', height: isTablet ? 420 : 580 }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '88%', height: '65%', borderRadius: 28, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80&auto=format&fit=crop" alt="Event" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, width: '60%', height: '45%', borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 60px rgba(15,14,12,0.12)' }}>
                <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80&auto=format&fit=crop" alt="Conference" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'absolute', bottom: 80, right: 0, padding: 20, borderRadius: 20, background: 'white', border: '1px solid var(--line)', boxShadow: '0 16px 48px rgba(15,14,12,0.1)', width: 220 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--orange-soft)', display: 'grid', placeItems: 'center', color: 'var(--orange)' }}><Ico.chart /></div>
                  <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 13 }}>Live dashboard</div>
                </div>
                <div style={{ fontFamily: 'Manrope', fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em' }}>$4,320</div>
                <div style={{ color: 'var(--muted)', fontSize: 12 }}>Revenue today</div>
                <div style={{ display: 'flex', gap: 3, marginTop: 10 }}>
                  {[28, 42, 36, 55, 48, 62, 58, 70, 65, 80, 72, 90].map((h, i) => (
                    <div key={i} style={{ flex: 1, height: h * 0.5, background: i > 8 ? 'var(--orange)' : 'var(--cream-2)', borderRadius: 3 }} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Trusted by */}
      <section style={{ padding: '64px 0 56px', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', marginTop: 80 }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 var(--container-pad)' }}>
          <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', textAlign: 'center', marginBottom: 28 }}>TRUSTED BY 1,400+ HOSTS ACROSS EUROPE</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: isMobile ? 24 : 48, alignItems: 'center', opacity: 0.35, flexWrap: 'wrap' }}>
            {['Sonar', 'Design Matters', 'Noma', 'Berghain', 'Tate Modern', 'Mutek'].map((name) => (
              <div key={name} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em' }}>{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '96px var(--container-pad) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— HOW IT WORKS</div>
            <h2 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.95 }}>Three steps to<br /><span style={{ fontStyle: 'italic', fontWeight: 500, color: 'var(--muted)' }}>sold out.</span></h2>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 20 }}>
          {steps.map((step, i) => (
            <div key={step.num} className="float-in" style={{ animationDelay: (i * 100) + 'ms' }} onMouseEnter={() => setActiveStep(i)}>
              <div style={{ borderRadius: 28, overflow: 'hidden', aspectRatio: '3/2', position: 'relative', marginBottom: 24 }}>
                <img src={step.img} alt={step.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', transform: activeStep === i ? 'scale(1.04)' : 'scale(1)' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(15,14,12,0.5))' }} />
                <div style={{ position: 'absolute', bottom: 20, left: 20, width: 48, height: 48, borderRadius: '50%', background: 'var(--orange)', color: '#fff', display: 'grid', placeItems: 'center' }}>{step.icon}</div>
              </div>
              <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 10 }}>{step.num}</div>
              <h3 style={{ fontFamily: 'Manrope', fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 10, lineHeight: 1.1 }}>{step.title}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--muted)', maxWidth: 380 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '96px var(--container-pad) 0' }}>
        <div style={{ borderRadius: 32, background: 'var(--ink)', color: 'var(--cream)', padding: isMobile ? 32 : 72, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at bottom left, rgba(255,91,31,0.2), transparent 50%)' }} />
          <div style={{ position: 'relative' }}>
            <div className="mono" style={{ fontSize: 12, color: 'var(--orange)', letterSpacing: '0.15em', marginBottom: 18 }}>— BUILT FOR HOSTS</div>
            <h2 style={{ fontSize: 'clamp(34px, 5.5vw, 56px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 56, maxWidth: 600 }}>Everything you need,<br />nothing you don't.</h2>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 2 }}>
              {features.map(([t, d, icon]) => <FeatureCard key={t} title={t} desc={d} icon={icon} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '96px var(--container-pad) 0' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 14 }}>— PRICING</div>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.95, marginBottom: 14 }}>Transparent. Simple.</h2>
          <p style={{ color: 'var(--muted)', fontSize: 18, maxWidth: 480, margin: '0 auto' }}>No monthly fees. We only earn when you sell.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: 20, maxWidth: 1100, margin: '0 auto' }}>
          {tiers.map((tier) => (
            <div key={tier.plan} style={{ padding: 36, borderRadius: 28, background: tier.cta ? 'var(--ink)' : 'white', color: tier.cta ? 'var(--cream)' : 'var(--ink)', border: tier.cta ? 'none' : '1px solid var(--line)', position: 'relative', overflow: 'hidden', boxShadow: tier.cta ? '0 24px 60px rgba(15,14,12,0.15)' : 'none' }}>
              {tier.cta && <div style={{ position: 'absolute', right: -30, top: -30, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, var(--orange), transparent 70%)', opacity: 0.5 }} />}
              <div style={{ position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 14 }}>{tier.plan}</div>
                  {tier.cta && <Tag bg="var(--orange)" color="#fff">Popular</Tag>}
                </div>
                <div style={{ fontFamily: 'Manrope', fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 4 }}>{tier.price}</div>
                <div style={{ fontSize: 14, opacity: 0.6, marginBottom: 28 }}>{tier.priceSub}</div>
                <div style={{ height: 1, background: tier.cta ? 'rgba(255,255,255,0.1)' : 'var(--line)', marginBottom: 24 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                  {tier.features.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                      <div style={{ width: 22, height: 22, borderRadius: '50%', background: tier.cta ? 'var(--orange)' : 'var(--orange-soft)', color: tier.cta ? '#fff' : 'var(--orange)', display: 'grid', placeItems: 'center', flexShrink: 0 }}><Ico.check /></div>
                      {f}
                    </div>
                  ))}
                </div>
                <PillButton primary={tier.cta} dark={!tier.cta} size="lg" style={{ width: '100%', justifyContent: 'center' }} icon={<Ico.arrow />}>
                  {tier.plan === 'Enterprise' ? 'Contact sales' : 'Get started'}
                </PillButton>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '96px var(--container-pad) 0' }}>
        <div style={{ borderRadius: 32, background: 'var(--cream-2)', padding: isMobile ? 28 : 72, display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1fr 1.2fr', gap: isMobile ? 28 : 56, alignItems: 'center' }}>
          <div style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: isMobile ? '16/9' : '4/5' }}>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&auto=format&fit=crop" alt="Marcus" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: 'Manrope', fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 28 }}>
              "Lumen replaced three tools for us — ticketing, CRM, and analytics. Our last event sold out in under four hours."
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div>
                <div style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: 17 }}>Marcus Engström</div>
                <div style={{ color: 'var(--muted)', fontSize: 14 }}>Head of Events, Stockholm Design Week</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 2, marginTop: 20 }}>
              {[1, 2, 3, 4, 5].map((i) => <Ico.star key={i} style={{ color: 'var(--orange)', width: 20, height: 20 }} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ maxWidth: 1440, margin: '0 auto', padding: '96px var(--container-pad) 0' }}>
        <div style={{ borderRadius: 32, position: 'relative', overflow: 'hidden', padding: isMobile ? '56px 28px' : 80, textAlign: 'center', color: 'white', background: `url(${ctaBg}) center/cover` }}>
          <div style={{ position: 'relative' }}>
            <h2 style={{ fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.92, marginBottom: 20 }}>Ready to fill<br />every seat?</h2>
            <p style={{ fontSize: 19, opacity: 0.75, maxWidth: 440, margin: '0 auto 36px', lineHeight: 1.5 }}>Your first event is free to list. No card required.</p>
            <PillButton primary size="lg" icon={<Ico.arrow />} onClick={() => navigate('/host/create')}>Create your first event</PillButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
