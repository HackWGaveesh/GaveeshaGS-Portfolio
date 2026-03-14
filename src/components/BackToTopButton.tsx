import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { scrollToPosition } from '../hooks/useLenis';

interface BackToTopButtonProps {
  show: boolean;
}

export default function BackToTopButton({ show }: BackToTopButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-[70] flex h-14 w-14 items-center justify-center rounded-full border border-border/70 bg-surface/80 text-foreground shadow-glow backdrop-blur-xl"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.92 }}
          transition={{ duration: reduceMotion ? 0 : 0.32, ease: 'easeOut' }}
          whileHover={reduceMotion ? undefined : { y: -4, scale: 1.05 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          onClick={() => scrollToPosition(0)}
        >
          <ArrowUp size={20} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
