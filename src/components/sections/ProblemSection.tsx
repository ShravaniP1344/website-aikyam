import { AnimatedSection } from '../motion/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { companyContent } from '../../data/companyContent';

export const ProblemSection = () => {
  const { problem } = companyContent;

  return (
    <AnimatedSection id="problem" className="py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading
              subtitle={problem.subtitle}
              title={problem.title}
              align="left"
            />
            <p className="text-xl text-silver/80 mb-8">
              {problem.solution}
            </p>
          </div>

          <div className="space-y-4">
            {problem.challenges.map((challenge, index) => (
              <GlassCard key={index} className="flex items-start gap-6">
                <span className="text-4xl font-bold text-cyan-400/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-lg text-silver/80">{challenge}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};
