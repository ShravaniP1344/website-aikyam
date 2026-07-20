import { AnimatedSection } from '../motion/AnimatedSection';
import { GlassCard } from '../ui/GlassCard';
import { companyContent } from '../../data/companyContent';

export const MissionVisionSection = () => {
  const { missionVision } = companyContent;

  return (
    <AnimatedSection id="mission" className="py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mission */}
          <GlassCard className="p-12">
            <div className="text-cyan-400 font-medium tracking-widest uppercase mb-6">
              {missionVision.missionTitle}
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-8">
              {missionVision.missionDescription}
            </h3>
            <ul className="space-y-4">
              {missionVision.missionCommitments.map((commitment, index) => (
                <li key={index} className="flex items-start gap-3 text-silver/80">
                  <span className="text-cyan-400 mt-1">•</span>
                  <p>{commitment}</p>
                </li>
              ))}
            </ul>
          </GlassCard>

          {/* Vision */}
          <GlassCard className="p-12">
            <div className="text-cyan-400 font-medium tracking-widest uppercase mb-6">
              {missionVision.visionTitle}
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              {missionVision.visionDescription1}
            </h3>
            <p className="text-silver/80 text-lg">
              {missionVision.visionDescription2}
            </p>
          </GlassCard>
        </div>
      </div>
    </AnimatedSection>
  );
};
