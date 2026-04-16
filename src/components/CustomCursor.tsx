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
  const [cursorText, setCursorText] = useState('');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 34, mass: 0.18 });
  const ringY = useSpring(y, { stiffness: 320, damping: 34, mass: 0.18 });

  // Trail ghost circles with increasing damping
  const trail1X = useSpring(x, { stiffness: 180, damping: 38, mass: 0.25 });
  const trail1Y = useSpring(y, { stiffness: 180, damping: 38, mass: 0.25 });
  const trail2X = useSpring(x, { stiffness: 120, damping: 42, mass: 0.3 });
  const trail2Y = useSpring(y, { stiffness: 120, damping: 42, mass: 0.3 });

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
      const interactiveEl = target?.closest(interactiveSelector);
      setInteractive(Boolean(interactiveEl));

      // Check for data-cursor-text attribute
      const textEl = target?.closest('[data-cursor-text]');
      setCursorText(textEl?.getAttribute('data-cursor-text') ?? '');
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

  const showText = cursorText.length > 0;
  const ringSize = showText ? 'h-16 w-16' : 'h-8 w-8';

  return (
    <>
      {/* Trail ghosts */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[87] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20"
        style={{ x: trail2X, y: trail2Y }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[88] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/35"
        style={{ x: trail1X, y: trail1Y }}
      />

      {/* Dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_rgba(108,132,255,0.45)] mix-blend-difference"
        style={{ x, y }}
      />

      {/* Ring with optional text */}
      <motion.div
        className={`pointer-events-none fixed left-0 top-0 z-[89] ${ringSize} -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center transition-[width,height] duration-200`}
        style={{
          x: ringX,
          y: ringY,
          scale: interactive && !showText ? 1.28 : 1,
          borderColor: interactive ? 'rgb(var(--accent-secondary) / 0.72)' : 'rgb(var(--accent-soft) / 0.5)',
          backgroundColor: interactive ? 'rgb(var(--accent) / 0.06)' : 'transparent',
        }}
      >
        {showText ? (
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-accent-soft">
            {cursorText}
          </span>
        ) : null}
      </motion.div>
    </>
  );
}
