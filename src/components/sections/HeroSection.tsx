import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { MagneticButton } from '../ui/MagneticButton';
import { HeroScene } from '../three/HeroScene';
import { companyContent } from '../../data/companyContent';

export const HeroSection = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { hero } = companyContent;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center pt-24">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -50 }}
          animate={prefersReducedMotion ? false : { opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-cyan-400 font-medium tracking-widest uppercase mb-6"
          >
            {companyContent.brand.tagline}
          </motion.div>
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
          >
            <span className="gradient-text">{hero.headline}</span>
          </motion.h1>
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-silver/80 mb-10 max-w-xl"
          >
            {hero.supportingText}
          </motion.p>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <MagneticButton onClick={() => scrollToSection('services')}>
              {hero.primaryCta}
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={() => scrollToSection('identity')}>
              {hero.secondaryCta}
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={prefersReducedMotion ? false : { opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="h-[500px] lg:h-[600px]"
        >
          <HeroScene />
        </motion.div>
      </div>
    </section>
  );
};
