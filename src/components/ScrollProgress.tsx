import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, reduceMotion ? { damping: 100, stiffness: 1000 } : {
    stiffness: 130,
    damping: 28,
    mass: 0.2,
  });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[80] h-1 origin-left bg-gradient-to-r from-accent via-accent-soft to-accent-secondary shadow-[0_0_30px_rgba(59,91,219,0.55)]"
      style={{ scaleX }}
    />
  );
}
