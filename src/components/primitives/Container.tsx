import * as React from 'react';
import { cn } from '@/lib/utils';

type ContainerProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
};

/** Centered page column with the shared fluid gutter. */
export const Container = ({ as: Tag = 'div', className, ...props }: ContainerProps) => (
  <Tag className={cn('container-page', className)} {...props} />
);
