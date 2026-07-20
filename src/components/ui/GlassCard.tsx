import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const GlassCard = ({ children, className = '', hover = true }: GlassCardProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { y: 20, opacity: 0 }}
      animate={prefersReducedMotion ? false : { y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={hover && !prefersReducedMotion ? { y: -8, transition: { duration: 0.3 } } : {}}
      className={`glass rounded-2xl p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
};
