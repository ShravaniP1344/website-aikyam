import { ReactNode, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { ArrowRight } from 'lucide-react';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export const MagneticButton = ({
  children,
  href,
  onClick,
  className = '',
  variant = 'primary',
}: MagneticButtonProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set((mouseX - centerX) * 0.2);
    y.set((mouseY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const baseClass = variant === 'primary' 
    ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/20' 
    : 'bg-transparent text-silver border-silver/30 hover:bg-white/5';

  const MotionComp = href ? motion.a : motion.button;

  return (
    <MotionComp
      ref={ref as any}
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`
        relative inline-flex items-center gap-3 px-8 py-4 rounded-full
        font-medium text-lg transition-colors duration-300
        glass ${baseClass} ${className}
      `}
      {...(href ? { href } : {})}
    >
      {children}
      <motion.div
        animate={{ x: isHovered ? 8 : 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowRight size={20} />
      </motion.div>
    </MotionComp>
  );
};
