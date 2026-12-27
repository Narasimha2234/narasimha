import type { CSSProperties } from 'react';
import type { Project } from '@/content/portfolio';

/** The project's colours as CSS variables, for anything standing in its world. */
export const theme = (p: Pick<Project, 'theme'>) => ({ '--p-bg': p.theme.bg, '--p-fg': p.theme.fg }) as CSSProperties;
