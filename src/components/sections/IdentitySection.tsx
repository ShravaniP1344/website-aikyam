import { AnimatedSection } from '../motion/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { Brain, Zap, Shield, Globe, TrendingUp } from 'lucide-react';
import { companyContent } from '../../data/companyContent';

export const IdentitySection = () => {
  const { identity } = companyContent;
  
  const keyPointsWithIcons = [
    { icon: Brain, text: identity.keyPoints[0] },
    { icon: Zap, text: identity.keyPoints[1] },
    { icon: Shield, text: identity.keyPoints[2] },
    { icon: Globe, text: identity.keyPoints[3] },
    { icon: TrendingUp, text: identity.keyPoints[4] },
  ] as const;

  return (
    <AnimatedSection id="identity" className="py-32">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle={identity.subtitle} title={identity.title} />

        <div className="max-w-4xl mx-auto mb-16">
          <p className="text-lg md:text-xl text-silver/80 mb-6">
            {identity.description1}
          </p>
          <p className="text-lg md:text-xl text-silver/80 mb-6">
            {identity.description2}
          </p>
          <p className="text-lg md:text-xl text-silver/80">
            {identity.description3}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {keyPointsWithIcons.map((item, index) => (
            <GlassCard key={index} className="text-center">
              <item.icon className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white">{item.text}</h4>
            </GlassCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};
