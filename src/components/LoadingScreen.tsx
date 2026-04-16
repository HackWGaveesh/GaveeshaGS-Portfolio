import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

const nameParts = 'Gaveesha G S'.split('');

export default function LoadingScreen() {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setProgress(100);
      return undefined;
    }

    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          return 100;
        }
        // Ease out — faster at start, slower near 100
        const remaining = 100 - current;
        const step = Math.max(1, Math.ceil(remaining * 0.12));
        return Math.min(100, current + step);
      });
    }, 32);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-bg"
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      exit={{
        clipPath: 'circle(0% at 50% 50%)',
        transition: { duration: reduceMotion ? 0 : 0.8, ease: [0.76, 0, 0.24, 1] },
      }}
      aria-hidden="true"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-surface/80 px-8 py-10 shadow-glow backdrop-blur-xl sm:px-12">
        <div className="aurora-layer opacity-70" />
        <motion.div
          className="relative flex flex-wrap justify-center gap-x-0.5 text-center text-3xl font-bold tracking-[0.18em] text-foreground sm:text-5xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.045 },
            },
          }}
        >
          {nameParts.map((character, index) => (
            <motion.span
              key={`${character}-${index}`}
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: reduceMotion ? 0 : 0.42, ease: 'easeOut' },
                },
              }}
            >
              {character === ' ' ? '\u00A0' : character}
            </motion.span>
          ))}
        </motion.div>
        <div className="relative mt-6 h-px w-full overflow-hidden bg-border/60">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-accent via-accent-soft to-accent-secondary"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="relative mt-4 text-center text-xs font-semibold uppercase tracking-[0.32em] text-muted">
          {progress}%
        </p>
      </div>
    </motion.div>
  );
}
