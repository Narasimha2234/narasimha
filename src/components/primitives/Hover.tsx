import { ArrowUpRight, type LucideIcon } from 'lucide-react';

/** Arrow that flies out while a second one arrives. Put `hover-host` on the link. */
export const Fly = ({ icon: Icon = ArrowUpRight, className = 'h-4 w-4' }: { icon?: LucideIcon; className?: string }) => (
  <span aria-hidden="true" className="arrow-fly">
    <Icon className={className} />
    <Icon className={className} />
  </span>
);

/** Label that rolls up and is replaced by a copy. Put `hover-host` on the link. */
export const Roll = ({ children }: { children: string }) => (
  <>
    <span aria-hidden="true" className="roll">
      <span data-t={children}>{children}</span>
    </span>
    <span className="sr-only">{children}</span>
  </>
);
