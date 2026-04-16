import { useEffect, useRef, type RefObject } from 'react';
import { useMotionValue, useReducedMotion } from 'framer-motion';
import { subscribeToLenisScroll } from './useLenis';

/**
 * Creates a parallax translateY offset based on scroll position.
 * Returns a MotionValue<number> representing the pixel offset.
 */
export function useScrollParallax(
  ref: RefObject<HTMLElement | null>,
  speed = 0.1,
) {
  const y = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const speedRef = useRef(speed);
  speedRef.current = speed;

  useEffect(() => {
    if (reduceMotion) {
      y.set(0);
      return;
    }

    const unsubscribe = subscribeToLenisScroll(() => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const viewCenter = window.innerHeight / 2;
      const offset = (center - viewCenter) * speedRef.current;

      y.set(offset);
    });

    return unsubscribe;
  }, [ref, reduceMotion, y]);

  return y;
}
