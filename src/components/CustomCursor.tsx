import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';

function isTouchDevice() {
  return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
}

export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const allowDesktopCursor = useMediaQuery('(min-width: 1280px) and (hover: hover) and (pointer: fine)');
  const [enabled, setEnabled] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 34, mass: 0.18 });
  const ringY = useSpring(y, { stiffness: 320, damping: 34, mass: 0.18 });

  const interactiveSelector = useMemo(
    () => 'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]',
    [],
  );

  useEffect(() => {
    if (reduceMotion || isTouchDevice() || !allowDesktopCursor) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);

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
    };
  }, [allowDesktopCursor, interactiveSelector, reduceMotion, x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_rgba(108,132,255,0.45)]"
        style={{ x, y }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[89] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-soft/60"
        style={{
          x: ringX,
          y: ringY,
          scale: interactive ? 1.28 : 1,
          borderColor: interactive ? 'rgb(var(--accent-secondary) / 0.72)' : 'rgb(var(--accent-soft) / 0.5)',
          backgroundColor: interactive ? 'rgb(var(--accent) / 0.06)' : 'transparent',
        }}
      />
    </>
  );
}
