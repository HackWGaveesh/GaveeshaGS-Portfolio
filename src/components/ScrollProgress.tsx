import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { subscribeToLenisScroll } from '../hooks/useLenis';

export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const scaleX = useSpring(
    progress,
    reduceMotion
      ? { damping: 100, stiffness: 1000 }
      : {
          stiffness: 130,
          damping: 28,
          mass: 0.2,
        },
  );

  useEffect(() => {
    return subscribeToLenisScroll((state) => {
      progress.set(state.progress);
    });
  }, [progress]);

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[80] h-1 origin-left bg-gradient-to-r from-accent via-accent-soft to-accent-secondary shadow-[0_0_30px_rgba(59,91,219,0.55)]"
      style={{ scaleX }}
    />
  );
}
