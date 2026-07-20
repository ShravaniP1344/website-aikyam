import { AnimatedSection } from '../motion/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { companyContent } from '../../data/companyContent';

export const PhilosophySection = () => {
  const { philosophy } = companyContent;

  return (
    <AnimatedSection id="philosophy" className="py-32">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle={philosophy.subtitle} title={philosophy.title} />

        <div className="max-w-4xl mx-auto mb-16">
          <p className="text-lg md:text-xl text-silver/80 mb-6">
            {philosophy.mainPhilosophy1}
          </p>
          <p className="text-lg md:text-xl text-silver/80">
            {philosophy.mainPhilosophy2}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {philosophy.principles.map((principle, index) => (
            <GlassCard key={index}>
              <div className="text-4xl font-bold text-cyan-400/20 mb-4">
              {principle.number}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{principle.title}</h3>
              <p className="text-silver/70">{principle.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};
