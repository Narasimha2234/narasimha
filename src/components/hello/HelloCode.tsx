import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Hello, Key } from './hello';

/** Syntax colours, all from the site's own palette. */
const tones = { k: 'text-ember', t: 'text-[#ffb39c]', a: 'text-[#d9c7a8]', p: 'text-cream-muted', w: 'text-cream' };
type Token = [tone: keyof typeof tones, text: string] | { edit: Key; quote?: boolean } | { hi: true };

const code: [indent: number, tokens: Token[]][] = [
  [0, [['k', 'export default function '], ['w', 'Hello'], ['p', '() {']]],
  [1, [['k', 'const '], ['w', '[hi, setHi] '], ['p', '= '], ['t', 'useState'], ['p', '('], { hi: true }, ['p', ')']]],
  [0, []],
  [1, [['k', 'return '], ['p', '(']]],
  [2, [['p', '<'], ['t', 'Sky '], ['a', 'color'], ['p', '='], { edit: 'color', quote: true }, ['p', '>']]],
  [3, [['p', '<'], ['t', 'Title '], ['a', 'size'], ['p', '={'], { edit: 'size' }, ['p', '}>'], { edit: 'greeting' }, ['p', '</'], ['t', 'Title'], ['p', '>']]],
  [3, [['p', '<'], ['t', 'Sun '], ['a', 'height'], ['p', '={'], ['w', 'hi'], ['p', '} />']]],
  [3, [['p', '<'], ['t', 'Button '], ['a', 'round'], ['p', '={'], { edit: 'round' }, ['p', '}']]],
  [4, [['a', 'onPress'], ['p', '={() => '], ['t', 'setHi'], ['p', '('], ['w', 'hi + 1'], ['p', ')}>']]],
  [4, [['w', 'Say hi']]],
  [3, [['p', '</'], ['t', 'Button'], ['p', '>']]],
  [2, [['p', '</'], ['t', 'Sky'], ['p', '>']]],
  [1, [['p', ')']]],
  [0, [['p', '}']]],
];

const START = 1.1;
/** Characters a second. */
const SPEED = 125;
const size = ([, tokens]: (typeof code)[number]) => 4 + tokens.reduce((n, t) => n + (Array.isArray(t) ? t[1].length : 7), 0);
const starts = code.reduce<number[]>((all, l) => [...all, all[all.length - 1] + size(l) / SPEED], [START]);
/** When a line has been typed, in seconds. The app uses it to build in step with the code. */
export const typedAt = (line: number) => starts[line + 1];

const names: Record<Key, string> = { color: 'Colour', greeting: 'Greeting', size: 'Title size', round: 'Corner radius' };

const HelloCode = ({ value, onEdit, className }: { value: Hello; onEdit: (k: Key) => void; className?: string }) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });

  return (
    <div ref={ref} role="group" aria-label="Live code. Change a value and the app beside it changes" className={cn('device-edge overflow-hidden rounded-[14px] bg-[#1b1a19]', className)}>
      <div className="flex h-10 items-center gap-3 border-b border-cream/10 bg-[#232120] px-4 md:h-11">
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-cream/20" />
          ))}
        </span>
        <span aria-hidden="true" className="ml-2 font-mono text-[0.8125rem] text-cream-soft">
          Hello.tsx
        </span>
      </div>
      <div className="px-3.5 py-4 font-mono text-[clamp(0.6875rem,3.25vw,0.9375rem)] leading-[2.05] md:px-6 md:py-6 md:text-[clamp(0.8125rem,1.28vw,1.125rem)] md:leading-[1.95]">
        {code.map(([indent, tokens], i) => (
          <motion.div
            key={i}
            initial={safe ? { clipPath: 'inset(-8px 100% -8px -8px)' } : false}
            animate={seen || !safe ? { clipPath: 'inset(-8px -8px -8px -8px)' } : undefined}
            transition={{ duration: safe ? size(code[i]) / SPEED : 0, ease: 'linear', delay: safe ? starts[i] : 0 }}
            className="flex min-h-[1em] whitespace-pre"
          >
            <span aria-hidden="true" className="hidden w-[3.2em] shrink-0 select-none text-cream/25 md:block">
              {i + 1}
            </span>
            <span aria-hidden="true">{'  '.repeat(indent)}</span>
            {!tokens.length && <span aria-hidden="true"> </span>}
            {tokens.map((t, j) => {
              if (Array.isArray(t))
                return (
                  <span key={j} aria-hidden="true" className={tones[t[0]]}>
                    {t[1]}
                  </span>
                );
              if ('hi' in t)
                return (
                  <motion.span key={`hi${value.hi}`} aria-hidden="true" initial={safe ? { opacity: 0, y: -8 } : false} animate={{ opacity: 1, y: 0 }} className="inline-block text-ember">
                    {value.hi}
                  </motion.span>
                );
              const v = value[t.edit];
              return (
                <button
                  key={j}
                  type="button"
                  aria-label={`${names[t.edit]}: ${v}. Change it`}
                  onClick={() => onEdit(t.edit)}
                  className="edit-value relative rounded-[0.3em] bg-ember/20 px-[0.25em] leading-[1.45] text-cream transition-colors duration-micro after:absolute after:-inset-x-1.5 after:-inset-y-1 hover:bg-ember hover:text-ink active:bg-ember active:text-ink"
                >
                  <motion.span key={String(v)} initial={safe ? { opacity: 0, y: 7 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }} className="inline-block">
                    {t.quote ? `"${v}"` : v}
                  </motion.span>
                </button>
              );
            })}
          </motion.div>
        ))}
      </div>
      <p className="border-t border-cream/10 px-4 py-3 text-small text-cream-soft md:px-6">Change a highlighted value. The app follows.</p>
    </div>
  );
};

export default HelloCode;
