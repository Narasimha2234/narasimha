import { useEffect, useState } from 'react';
import { useMotionSafe } from '@/lib/motion';

const query = '(min-height: 540px)';

/** Pinned scroll scenes need motion allowed and enough height (not a phone held sideways). */
export const usePinned = () => {
  const safe = useMotionSafe();
  const [tall, setTall] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const f = () => setTall(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return safe && tall;
};
