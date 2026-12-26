import { cn } from '@/lib/utils';
import type { Shot } from '@/content/portfolio';

/** Neutral phone body around a 390 x 844 screenshot. Size it by width or height. */
export const Phone = ({ shot, className, eager, children }: { shot?: Shot; className?: string; eager?: boolean; children?: React.ReactNode }) => (
  <div className={cn('device-edge relative aspect-[390/844] rounded-[14.5%/6.7%] bg-[#0a0a0a]', className)}>
    <div className="absolute inset-x-[2.4%] inset-y-[1.1%] overflow-hidden rounded-[12.6%/5.8%] bg-ink-surface">
      {shot && <img src={shot.src} alt={shot.alt} width={780} height={1688} loading={eager ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover" />}
      {children}
    </div>
  </div>
);

export const BrowserBar = ({ url, className }: { url: string; className?: string }) => (
  <div aria-hidden="true" className={cn('flex h-8 shrink-0 items-center gap-3 bg-[#1f1e1d] px-3.5 md:h-9', className)}>
    <span className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-2 w-2 rounded-full bg-cream/20" />
      ))}
    </span>
    <span className="mx-auto truncate rounded-md bg-ink/70 px-4 py-0.5 text-[0.75rem] leading-5 text-cream-soft">{url}</span>
    <span className="w-9" />
  </div>
);

/** Neutral browser window. The screenshot fills the width; taller pages are cropped to `ratio`. */
export const Browser = ({ shot, url, className, ratio = '3 / 2', eager }: { shot: Shot; url: string; className?: string; ratio?: string; eager?: boolean }) => (
  <div className={cn('device-edge overflow-hidden rounded-[10px] bg-ink-surface', className)}>
    <BrowserBar url={url} />
    <div style={{ aspectRatio: ratio }}>
      <img src={shot.src} alt={shot.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover object-top" />
    </div>
  </div>
);
