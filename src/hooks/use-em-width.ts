import { useLayoutEffect, useState, type RefObject } from 'react';

/** Width of a one-line heading in em, so it can be sized to fill the screen. Transforms do not affect it. */
export const useEmWidth = (ref: RefObject<HTMLElement>, text: string, watch?: unknown) => {
  const [em, setEm] = useState(text.length * 0.5);
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (el) setEm(el.offsetWidth / parseFloat(getComputedStyle(el).fontSize));
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [ref, text, watch]);
  return em;
};
