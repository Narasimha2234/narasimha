import { AnimatePresence, motion } from 'framer-motion';
import { Phone } from '@/components/devices/Devices';
import { ease, spring, useMotionSafe } from '@/lib/motion';
import type { Hello } from './hello';
import { skies } from './hello';

/**
 * The app the code describes: a greeting, a sun and a button. Each part arrives
 * as its line is typed, and every "hi" lifts the sun a little further.
 */
const HelloApp = ({ value, onHi, at, className }: { value: Hello; onHi: () => void; at: (line: number) => number; className?: string }) => {
  const safe = useMotionSafe();
  const { sky, fg, sun } = skies[value.color];
  const appear = (line: number) => ({ duration: safe ? 0.7 : 0, ease: ease.expo, delay: safe ? at(line) : 0 });
  const change = { duration: safe ? 0.6 : 0, ease: ease.out };

  return (
    <Phone className={className}>
      <div role="group" aria-label="The app this code makes" className="absolute inset-0 overflow-hidden bg-[#1b1a19] [container-type:inline-size]">
        <motion.div initial={safe ? { clipPath: 'circle(0% at 50% 42%)' } : false} animate={{ clipPath: 'circle(120% at 50% 42%)' }} transition={{ ...appear(4), duration: safe ? 1.1 : 0 }} className="absolute inset-0 bg-ink">
          <motion.div initial={false} animate={{ backgroundColor: sky }} transition={change} className="absolute inset-x-0 top-0 h-[165cqw]" />

          {/* sun, behind the horizon */}
          <motion.div initial={safe ? { y: '60cqw' } : false} animate={{ y: 0 }} transition={{ ...appear(6), duration: safe ? 1.2 : 0 }} className="absolute left-[27cqw] top-[111cqw] h-[46cqw] w-[46cqw]">
            <motion.div initial={false} animate={{ y: `${-(value.hi % 5) * 24}%`, backgroundColor: sun }} transition={safe ? { ...spring.soft, backgroundColor: change } : { duration: 0 }} className="h-full w-full rounded-full" />
          </motion.div>

          {/* rings that spread with each hi */}
          <AnimatePresence>
            {safe && value.hi > 0 && (
              <motion.span
                key={value.hi}
                aria-hidden="true"
                initial={{ scale: 0.3, opacity: 0.7 }}
                animate={{ scale: 3.4, opacity: 0 }}
                transition={{ duration: 1.3, ease: ease.out }}
                className="absolute left-[27cqw] top-[90cqw] h-[46cqw] w-[46cqw] rounded-full border-[1.2cqw]"
                style={{ borderColor: sun }}
              />
            )}
          </AnimatePresence>

          <svg aria-hidden="true" viewBox="0 0 100 90" preserveAspectRatio="none" className="absolute -left-0.5 top-[129cqw] h-[90cqw] w-[calc(100%+4px)]">
            <path d="M0 22 C 34 22 58 4 100 0 V 90 H 0 Z" fill="#121212" />
          </svg>
        </motion.div>

        <motion.div initial={safe ? { opacity: 0, y: '8cqw' } : false} animate={{ opacity: 1, y: 0 }} transition={appear(5)} className="absolute inset-x-[8cqw] top-[27cqw]">
          <motion.p
            initial={false}
            animate={{ color: fg, fontSize: value.size === 72 ? '21.5cqw' : '14cqw' }}
            transition={safe ? { ...spring.soft, color: change } : { duration: 0 }}
            className="whitespace-nowrap font-semibold leading-[1.05] tracking-[-0.06em]"
          >
            {value.greeting}
          </motion.p>
          <motion.p initial={false} animate={{ color: fg }} transition={change} className="mt-[2cqw] text-[6.6cqw] font-medium leading-tight tracking-[-0.03em]">
            I’m Narasimha
          </motion.p>
        </motion.div>

        <motion.div initial={safe ? { opacity: 0, scale: 0.7 } : false} animate={{ opacity: 1, scale: 1 }} transition={appear(10)} className="absolute inset-x-[8cqw] top-[163cqw]">
          <motion.button
            type="button"
            onClick={onHi}
            whileTap={{ scale: 0.94 }}
            initial={false}
            animate={{ borderRadius: value.round === 28 ? '10cqw' : '2.5cqw' }}
            transition={spring.press}
            className="flex h-[19cqw] w-full items-center justify-center bg-cream text-[6.8cqw] font-semibold tracking-[-0.03em] text-ink"
          >
            Say hi
          </motion.button>
        </motion.div>

        <div aria-hidden="true" className="absolute left-1/2 top-[3.2cqw] h-[8cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </Phone>
  );
};

export default HelloApp;
