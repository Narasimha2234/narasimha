/** First focusable element on the page. Becomes visible on keyboard focus. */
export const SkipLink = ({ href = '#main' }: { href?: string }) => (
  <a
    href={href}
    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-small focus:font-medium focus:text-primary-foreground"
  >
    Skip to content
  </a>
);
