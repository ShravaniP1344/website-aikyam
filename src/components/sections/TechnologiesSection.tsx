import { AnimatedSection } from '../motion/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { technologyGroups } from '../../data/technologies';

export const TechnologiesSection = () => {
  return (
    <AnimatedSection id="technologies" className="py-32">
      <div className="container mx-auto px-6">
        <SectionHeading
          subtitle="Our Stack"
          title="Modern technologies. Limitless potential."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologyGroups.map((group, index) => (
            <GlassCard key={index}>
              <h4 className="text-lg font-bold text-cyan-400 mb-4">{group.name}</h4>
              <div className="flex flex-wrap gap-2">
                {group.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-sm text-silver/80 glass"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};
