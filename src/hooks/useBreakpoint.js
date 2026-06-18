import { useState, useEffect } from 'react';

const QUERIES = { isMobile: '(max-width: 640px)', isTablet: '(max-width: 1024px)' };

export default function useBreakpoint() {
  const [state, setState] = useState(() => ({
    isMobile: window.matchMedia(QUERIES.isMobile).matches,
    isTablet: window.matchMedia(QUERIES.isTablet).matches,
  }));

  useEffect(() => {
    const mqs = Object.entries(QUERIES).map(([key, q]) => [key, window.matchMedia(q)]);
    const update = () => setState((prev) => {
      const next = Object.fromEntries(mqs.map(([key, mq]) => [key, mq.matches]));
      return { ...prev, ...next };
    });
    mqs.forEach(([, mq]) => mq.addEventListener('change', update));
    update();
    return () => mqs.forEach(([, mq]) => mq.removeEventListener('change', update));
  }, []);

  return state;
}
