import { AnimatedSection } from '../motion/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { services } from '../../data/services';

export const ServicesSection = () => {
  return (
    <AnimatedSection id="services" className="py-32">
      <div className="container mx-auto px-6">
        <SectionHeading
          subtitle="What We Do"
          title="End-to-end AI capabilities built for impact."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((serviceCategory, index) => (
            <GlassCard key={index} className="hover:border-cyan-500/30">
              <h3 className="text-2xl font-bold mb-4 text-cyan-400">
                {serviceCategory.category}
              </h3>
              <ul className="space-y-2">
                {serviceCategory.items.map((item, i) => (
                  <li key={i} className="text-silver/70 flex items-start gap-2">
                    <span className="mt-1 text-cyan-400/50">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};
