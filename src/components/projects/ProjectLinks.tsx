import { Fly, Roll } from '@/components/primitives/Hover';
import type { Project } from './projectsData';

const TextLink = ({ href, label, sr }: { href: string; label: string; sr: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="tap hover-host inline-flex items-center gap-1.5 text-small text-cream outline-none transition-colors duration-ui hover:text-foreground focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-background"
  >
    <span className="ul-draw">
      <Roll>{label}</Roll>
    </span>
    <span className="sr-only"> of {sr}</span>
    <Fly />
  </a>
);

export const ProjectLinks = ({ p, className }: { p: Project; className?: string }) =>
  p.liveUrl || p.githubUrl ? (
    <div className={className ?? 'flex flex-wrap gap-x-7'}>
      {p.liveUrl && (
        <TextLink href={p.liveUrl} label="Live site" sr={p.title} />
      )}
      {p.githubUrl && (
        <TextLink href={p.githubUrl} label="Source code" sr={p.title} />
      )}
    </div>
  ) : null;
