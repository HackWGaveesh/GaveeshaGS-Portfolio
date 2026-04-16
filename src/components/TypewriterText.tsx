import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

interface TypewriterTextProps {
  items: string[];
}

export default function TypewriterText({ items }: TypewriterTextProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentText = items[index] ?? '';
  const longestLength = useMemo(
    () => items.reduce((max, item) => Math.max(max, item.length), 0),
    [items],
  );

  useEffect(() => {
    if (items.length <= 1 || isPaused) {
      return undefined;
    }

    const rotateTimer = window.setTimeout(() => {
      setIndex((currentIndex) => (currentIndex + 1) % items.length);
    }, reduceMotion ? 2600 : 2200);

    return () => window.clearTimeout(rotateTimer);
  }, [index, items, reduceMotion, isPaused]);

  return (
    <span
      className="inline-flex items-center gap-2 font-medium text-muted-strong"
      style={{ minWidth: `${Math.max(longestLength, 16)}ch` }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <span className="relative block overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={`${index}-${currentText}`}
            className="block whitespace-nowrap"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
          >
            {currentText}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="h-6 w-px animate-pulse bg-accent-soft" aria-hidden="true" />
    </span>
  );
}
