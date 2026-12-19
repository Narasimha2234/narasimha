import { motion, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { useFlowActive, useFlowReveal } from '@/components/flow/FlowProvider';
import { useScrub } from '@/lib/motion';

/**
 * Technologies. Every reveal here is derived from the orange line: a category
 * stays at zero until the line reaches its row, then its number, heading (from
 * under a mask) and technologies follow. Nothing here has its own trigger.
 * Grouped from the tools already listed on the original portfolio.
 */

const categories = [
  { title: 'Mobile', items: ['React Native', 'Expo', 'React Native CLI'] },
  { title: 'Web', items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'UI Engineering', items: ['Material UI', 'Tailwind CSS', 'Shadcn/UI', 'Framer Motion', 'Figma'] },
  { title: 'Architecture', items: ['Redux', 'Redux Toolkit', 'REST APIs', 'Java', 'Spring Boot', 'Hibernate', 'JDBC', 'MySQL'] },
  { title: 'Integrations', items: ['Firebase', 'Axios', 'Razorpay', 'JWT'] },
  { title: 'Build & Release', items: ['Git', 'GitHub', 'App Store', 'Google Play'] },
];

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

const Category = ({ i, title, items, active }: { i: number; title: string; items: string[]; active: boolean }) => {
  const r = useFlowReveal(`cat${i}`, 160);
  const num = useScrub(r, 0, 0.3);
  const head = useScrub(r, 0.12, 0.55);
  const list = useScrub(r, 0.4, 1);
  const headY = useTransform(head, [0, 1], ['115%', '0%']);
  const listY = useTransform(list, [0, 1], [10, 0]);
  const on = <T extends object>(s: T) => (active ? s : undefined);

  return (
    <div data-flow={`cat-${i}`}>
      <motion.p style={on({ opacity: num })} className="font-mono text-mono text-cream-muted">
        {String(i + 1).padStart(2, '0')}
      </motion.p>
      <h3 className="mt-4 overflow-hidden text-h3" style={mask}>
        <motion.span className="block" style={on({ y: headY })}>
          {title}
        </motion.span>
      </h3>
      <motion.p style={on({ opacity: list, y: listY })} className="mt-4 max-w-measure text-lead text-cream-soft">
        {items.join(', ')}
      </motion.p>
    </div>
  );
};

const Rule = ({ progress }: { progress?: MotionValue<number> }) => (
  <motion.div aria-hidden="true" data-flow="eco-rule" className="mt-[clamp(1.95rem,1.46rem+2.44vw,3.9rem)] h-px origin-center bg-line" style={progress ? { scaleX: progress } : undefined} />
);

const EcosystemSection = () => {
  const active = useFlowActive();
  const head = useFlowReveal('ecoHead', 160);
  const label = useScrub(head, 0, 0.4);
  const title = useScrub(head, 0.15, 0.8);
  const titleY = useTransform(title, [0, 1], ['115%', '0%']);
  const rule = useFlowReveal('ecoRule', 220);

  return (
    <section id="skills" aria-labelledby="eco-title" className="section-y border-t border-line">
      <Container>
        <div data-flow="eco-head" className="mb-[clamp(1.7rem,1.22rem+1.95vw,3.41rem)]">
          <motion.p
            style={active ? { opacity: label } : undefined}
            className="mb-6 text-small tracking-[0.18em] text-cream-muted"
          >
            TECHNOLOGIES
          </motion.p>
          <h2 id="eco-title" className="overflow-hidden text-h1" style={mask}>
            <motion.span className="block" style={active ? { y: titleY } : undefined}>
              Tools I work with
            </motion.span>
          </h2>
        </div>

        <div
          data-flow="eco-rows"
          className="grid gap-x-[clamp(2.92rem,6.82vw,7.8rem)] gap-y-8 md:grid-cols-2 md:gap-y-[clamp(1.95rem,1.46rem+1.95vw,3.41rem)]"
        >
          {categories.map((c, i) => (
            <Category key={c.title} i={i} {...c} active={active} />
          ))}
        </div>

        <Rule progress={active ? rule : undefined} />
      </Container>
    </section>
  );
};

export default EcosystemSection;
