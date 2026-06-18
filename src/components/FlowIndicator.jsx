import { useLocation } from 'react-router-dom';

const FLOW_STEPS = ['detail', 'seats', 'checkout'];

export default function FlowIndicator() {
  const { pathname } = useLocation();

  let currentStep = null;
  if (/\/events\/[^/]+$/.test(pathname)) currentStep = 'detail';
  else if (pathname.endsWith('/seats')) currentStep = 'seats';
  else if (pathname.endsWith('/checkout')) currentStep = 'checkout';

  if (!currentStep) return null;

  const label = { detail: 'Reviewing event', seats: 'Choosing seats', checkout: 'Checkout' }[currentStep];
  const stepIdx = FLOW_STEPS.indexOf(currentStep);

  return (
    <div style={{
      position: 'fixed', bottom: 'max(16px, env(safe-area-inset-bottom))', left: '50%', transform: 'translateX(-50%)', zIndex: 40,
      padding: '10px 14px', borderRadius: 999, background: 'var(--ink)', color: 'var(--cream)',
      boxShadow: '0 10px 40px rgba(15,14,12,0.25)', display: 'flex', alignItems: 'center', gap: 10,
      fontFamily: 'Manrope', fontSize: 13, fontWeight: 500,
      maxWidth: 'calc(100vw - 32px)', whiteSpace: 'nowrap',
    }}>
      <div style={{ display: 'flex', gap: 4 }}>
        {FLOW_STEPS.map((step, i) => (
          <div key={step} style={{
            width: step === currentStep ? 24 : 8, height: 8, borderRadius: 999,
            background: stepIdx >= i ? 'var(--orange)' : 'rgba(255,255,255,0.2)',
            transition: 'all 0.3s',
          }} />
        ))}
      </div>
      <span style={{ opacity: 0.7 }}>{label}</span>
    </div>
  );
}
