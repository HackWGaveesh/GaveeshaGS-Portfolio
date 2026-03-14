import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  items: string[];
}

export default function TypewriterText({ items }: TypewriterTextProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState(items[0] ?? '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (items.length === 0) {
      return undefined;
    }

    if (reduceMotion) {
      setDisplayText(items[index] ?? '');
      const rotateTimer = window.setTimeout(() => {
        setIndex((currentIndex) => (currentIndex + 1) % items.length);
      }, 2200);
      return () => window.clearTimeout(rotateTimer);
    }

    const current = items[index] ?? '';
    const atTarget = !deleting && displayText === current;
    const cleared = deleting && displayText.length === 0;

    const timeout = window.setTimeout(
      () => {
        if (atTarget) {
          setDeleting(true);
          return;
        }

        if (cleared) {
          setDeleting(false);
          setIndex((currentIndex) => (currentIndex + 1) % items.length);
          return;
        }

        setDisplayText((currentText) => {
          if (deleting) {
            return currentText.slice(0, -1);
          }

          return current.slice(0, currentText.length + 1);
        });
      },
      atTarget ? 1400 : deleting ? 48 : 72,
    );

    return () => window.clearTimeout(timeout);
  }, [deleting, displayText, index, items, reduceMotion]);

  return (
    <span className="inline-flex items-center gap-2 font-medium text-muted-strong">
      <AnimatePresence mode="wait">
        <motion.span
          key={`${index}-${displayText}`}
          initial={{ opacity: 0.5, y: reduceMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
        >
          {displayText}
        </motion.span>
      </AnimatePresence>
      <span className="h-6 w-px animate-pulse bg-accent-soft" aria-hidden="true" />
    </span>
  );
}
