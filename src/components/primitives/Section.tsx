import * as React from 'react';
import { cn } from '@/lib/utils';

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  /** id of the heading inside, so the region has an accessible name. */
  labelledBy?: string;
  /** Drop the vertical rhythm for sections that manage their own height. */
  flush?: boolean;
};

/** A page section with the shared vertical rhythm. Use one h2 inside it. */
export const Section = ({ labelledBy, flush, className, ...props }: SectionProps) => (
  <section
    aria-labelledby={labelledBy}
    className={cn('relative', !flush && 'section-y', className)}
    {...props}
  />
);
