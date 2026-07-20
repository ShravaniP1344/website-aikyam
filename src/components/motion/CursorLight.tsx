import { motion, useSpring, useTransform } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';
import { useIsMobile } from '../../hooks/useIsMobile';

export const CursorLight = () => {
  const isMobile = useIsMobile();
  const { x, y } = useMousePosition();

  const mouseX = useSpring(x, { stiffness: 500, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 30 });

  const backgroundStyle = useTransform(
    [mouseX, mouseY],
    ([latestX, latestY]) =>
      `radial-gradient(600px circle at ${latestX}px ${latestY}px, rgba(34, 211, 238, 0.08), transparent 40%)`
  );

  if (isMobile) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background: backgroundStyle }}
    />
  );
};
