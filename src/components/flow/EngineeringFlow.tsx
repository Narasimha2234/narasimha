import AboutSection from '@/components/AboutSection';
import EcosystemSection from '@/components/EcosystemSection';
import { FlowProvider } from './FlowProvider';

/** About and Technologies share one master orange line. */
const EngineeringFlow = () => (
  <FlowProvider>
    <AboutSection />
    <EcosystemSection />
  </FlowProvider>
);

export default EngineeringFlow;
