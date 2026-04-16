import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useKonamiCode } from '../hooks/useKonamiCode';

const CONFETTI_COUNT = 28;
const COLORS = ['#6C84FF', '#FF7AB6', '#7BE0C2', '#FFC86B', '#C58CFF'];

export default function KonamiEasterEgg() {
  const reduceMotion = useReducedMotion() ?? false;
  const [unlocked, setUnlocked] = useState(false);
  const [confettiSeed, setConfettiSeed] = useState(0);

  useKonamiCode(() => {
    setUnlocked(true);
    setConfettiSeed((n) => n + 1);
  });

  useEffect(() => {
    if (!unlocked) return undefined;
    const timer = window.setTimeout(() => setUnlocked(false), 4500);
    return () => window.clearTimeout(timer);
  }, [unlocked, confettiSeed]);

  return (
    <AnimatePresence>
      {unlocked ? (
        <motion.div
          key="konami-toast"
          className="pointer-events-none fixed inset-x-0 top-24 z-[95] flex justify-center px-4"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
          aria-live="polite"
        >
          <div className="relative">
            {!reduceMotion
              ? Array.from({ length: CONFETTI_COUNT }).map((_, index) => {
                  const angle = (index / CONFETTI_COUNT) * Math.PI * 2;
                  const distance = 160 + Math.random() * 80;
                  const color = COLORS[index % COLORS.length];
                  return (
                    <motion.span
                      key={`${confettiSeed}-${index}`}
                      className="absolute left-1/2 top-1/2 h-2 w-2 rounded-[2px]"
                      style={{ backgroundColor: color }}
                      initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                      animate={{
                        x: Math.cos(angle) * distance,
                        y: Math.sin(angle) * distance,
                        opacity: 0,
                        rotate: Math.random() * 540,
                      }}
                      transition={{ duration: 1.4, ease: 'easeOut' }}
                    />
                  );
                })
              : null}
            <div className="relative flex items-center gap-3 rounded-full border border-accent/40 bg-surface/90 px-6 py-3 shadow-glow backdrop-blur-xl">
              <Sparkles size={18} className="text-accent-soft" />
              <p className="text-sm font-semibold text-foreground">
                Konami unlocked — you found the secret. Let&apos;s talk.
              </p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
