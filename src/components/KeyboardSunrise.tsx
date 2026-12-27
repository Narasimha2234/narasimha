import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sunrise from '@/components/Sunrise';
import { ease, useMotionSafe } from '@/lib/motion';

const STRIP = 112;

/** Tallest the screen has been at each width, so an open keyboard can be told from a small screen. */
const tallest: Record<number, number> = {};

/** True while an on-screen keyboard is covering part of the page. */
export const useKeyboardOpen = () => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv || !window.matchMedia('(pointer: coarse)').matches) return;
    const measure = () => {
      const w = Math.round(vv.width * vv.scale);
      const h = vv.height * vv.scale;
      tallest[w] = Math.max(tallest[w] ?? window.innerHeight, h);
      setOpen(h < tallest[w] - 120);
    };
    measure();
    vv.addEventListener('resize', measure);
    return () => vv.removeEventListener('resize', measure);
  }, []);
  return open;
};

/**
 * While someone types on a phone the keyboard hides the horizon, so the
 * keyboard becomes one: the same sun rises from its top edge. Also keeps the
 * field being typed in clear of it.
 */
const KeyboardSunrise = ({ field, step, text }: { field: HTMLElement | null; step: number; text: string }) => {
  const safe = useMotionSafe();
  const strip = useRef<HTMLDivElement>(null);
  // On its side, a phone has no room to spare above the keyboard.
  const show = !!field && (window.visualViewport?.height ?? 0) > 260;

  useEffect(() => {
    const vv = window.visualViewport;
    if (!show || !vv) return;
    const place = () => {
      if (strip.current) strip.current.style.transform = `translateY(${vv.offsetTop + vv.height - STRIP}px)`;
    };
    place();
    vv.addEventListener('resize', place);
    vv.addEventListener('scroll', place);
    return () => {
      vv.removeEventListener('resize', place);
      vv.removeEventListener('scroll', place);
    };
  }, [show]);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!show || !field || !vv) return;
    // After the browser has done its own scrolling.
    const t = window.setTimeout(() => {
      const floor = vv.offsetTop + vv.height - STRIP - 12;
      const { top, bottom } = field.getBoundingClientRect();
      // On the last field, make room for the send button too, unless that would push the field away.
      const send = field.closest('form')?.querySelector('[type=submit]')?.getBoundingClientRect().bottom ?? bottom;
      const withSend = field.matches('textarea') && top - (send - floor) > vv.offsetTop + 72;
      const under = (withSend ? send : bottom) - floor;
      if (under > 0) window.scrollBy({ top: under, behavior: safe ? 'smooth' : 'auto' });
    }, 320);
    return () => window.clearTimeout(t);
  }, [show, field, text, safe]);

  return createPortal(
    <AnimatePresence>
      {show && (
        <div ref={strip} aria-hidden="true" data-keyboard-sun="" style={{ height: STRIP }} className="pointer-events-none fixed inset-x-0 top-0 z-40 overflow-hidden">
          <motion.div
            initial={safe ? { opacity: 0, y: 40 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: safe ? 0.6 : 0, ease: ease.expo }}
            className="absolute inset-0 bg-gradient-to-t from-ink from-55% to-ink/90 [mask-image:linear-gradient(transparent,#000_30%)]"
          >
            <Sunrise step={step} className="[--d:4.5rem] [--h:2.25rem]" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default KeyboardSunrise;
