import { AnimatedSection } from '../motion/AnimatedSection';
import { GlassCard } from '../ui/GlassCard';
import { companyContent } from '../../data/companyContent';

export const PromiseSection = () => {
  const { promise } = companyContent;

  return (
    <AnimatedSection id="promise" className="py-32">
      <div className="container mx-auto px-6">
        <GlassCard className="p-12 md:p-20">
          <div className="text-cyan-400 font-medium tracking-widest uppercase mb-6 text-center">
            {promise.subtitle}
          </div>
          <div className="max-w-4xl mx-auto space-y-4 mb-12">
            <p className="text-2xl md:text-3xl font-semibold text-white">
              {promise.content1}
            </p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content2}</p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content3}</p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content4}</p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content5}</p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content6}</p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content7}</p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content8}</p>
            <p className="text-xl md:text-2xl text-silver/80">{promise.content9}</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-silver/80 mb-8">
              {promise.visionText}
            </p>
            <ul className="space-y-3 mb-12">
              {promise.visionPoints.map((point, index) => (
                <li key={index} className="text-lg text-silver/80 flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="text-2xl md:text-3xl font-bold text-center gradient-text">
              {promise.closingLine}
            </p>
          </div>
        </GlassCard>
      </div>
    </AnimatedSection>
  );
};
