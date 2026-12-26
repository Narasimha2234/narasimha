import { Container } from '@/components/primitives/Container';
import { Roll } from '@/components/primitives/Hover';
import { PageLink } from '@/components/transition/PageTransition';

const NotFound = () => (
  <Container className="flex min-h-svh flex-col justify-center">
    <h1 className="text-display">This page doesn’t exist</h1>
    <p className="mt-4 text-lead text-cream-soft">The link may be old, or the address may have a typo.</p>
    <PageLink to="/" className="tap hover-host mt-4 inline-flex items-center self-start font-medium">
      <span className="ul-draw">
        <Roll>Go to the home page</Roll>
      </span>
    </PageLink>
  </Container>
);

export default NotFound;
