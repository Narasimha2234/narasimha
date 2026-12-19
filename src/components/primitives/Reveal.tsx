import * as React from 'react';
import { motion } from 'framer-motion';
import { inView, rise, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/** Fade-and-rise on first scroll into view. Renders plainly under reduced motion. */
export const Reveal = ({
  className,
  delay = 0,
  as = 'div',
  children,
}: {
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'article' | 'p';
  children: React.ReactNode;
}) => {
  const safe = useMotionSafe();
  const Tag = motion[as];
  return (
    <Tag
      className={cn(className)}
      initial={safe ? 'hidden' : false}
      whileInView="show"
      viewport={inView}
      variants={rise}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
};
