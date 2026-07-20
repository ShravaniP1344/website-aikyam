import { motion } from 'framer-motion';
import { sections } from '../../data/sections';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useIsMobile } from '../../hooks/useIsMobile';

export const SectionProgressNav = () => {
  const activeSection = useActiveSection();
  const isMobile = useIsMobile();

  if (isMobile) return null;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden md:block"
    >
      <div className="flex flex-col items-center gap-6">
        {sections.map((section, index) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="group flex items-center gap-4"
            >
              <span
                className={`text-sm font-mono transition-colors duration-300 ${
                  isActive ? 'text-cyan-400' : 'text-silver/50'
                }`}
              >
                0{index}
              </span>
              <div className="relative">
                <div className="h-px w-8 bg-silver/20" />
                {isActive && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-px bg-cyan-400"
                    initial={{ width: 0 }}
                    animate={{ width: 32 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </div>
              <span
                className={`text-sm transition-all duration-300 ${
                  isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                } group-hover:opacity-100 group-hover:translate-x-0`}
              >
                {section.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};
