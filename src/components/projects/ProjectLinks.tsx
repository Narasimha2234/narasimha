import { ArrowUpRight } from 'lucide-react';
import type { Project } from './projectsData';

const TextLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="tap group/link inline-flex items-center gap-1 text-small text-cream underline decoration-line underline-offset-[6px] transition-colors duration-micro hover:decoration-ember"
  >
    {children}
    <ArrowUpRight
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-ui ease-expo group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
    />
  </a>
);

export const ProjectLinks = ({ p, className }: { p: Project; className?: string }) =>
  p.liveUrl || p.githubUrl ? (
    <div className={className ?? 'flex flex-wrap gap-x-7'}>
      {p.liveUrl && (
        <TextLink href={p.liveUrl}>
          Live site<span className="sr-only"> of {p.title}</span>
        </TextLink>
      )}
      {p.githubUrl && (
        <TextLink href={p.githubUrl}>
          Source code<span className="sr-only"> of {p.title}</span>
        </TextLink>
      )}
    </div>
  ) : null;
