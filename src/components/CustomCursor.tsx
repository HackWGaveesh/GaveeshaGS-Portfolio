import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

function isTouchDevice() {
  return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
}

export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 180, damping: 24, mass: 0.25 });
  const ringY = useSpring(y, { stiffness: 180, damping: 24, mass: 0.25 });

  const interactiveSelector = useMemo(
    () => 'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]',
    [],
  );

  useEffect(() => {
    if (reduceMotion || isTouchDevice()) {
      setEnabled(false);
      document.body.classList.remove('cursor-none-active');
      return undefined;
    }

    setEnabled(true);
    document.body.classList.add('cursor-none-active');

    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const handleOver = (event: Event) => {
      const target = event.target as Element | null;
      setInteractive(Boolean(target?.closest(interactiveSelector)));
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleOver);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.body.classList.remove('cursor-none-active');
    };
  }, [interactiveSelector, reduceMotion, x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_18px_rgba(108,132,255,0.75)] md:block"
        style={{ x, y }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[89] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-soft/60 md:block"
        style={{
          x: ringX,
          y: ringY,
          scale: interactive ? 1.55 : 1,
          borderColor: interactive ? 'rgb(var(--accent-secondary) / 0.9)' : 'rgb(var(--accent-soft) / 0.55)',
          backgroundColor: interactive ? 'rgb(var(--accent) / 0.08)' : 'transparent',
        }}
      />
    </>
  );
}
