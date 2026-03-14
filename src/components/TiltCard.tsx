import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

const springConfig = { stiffness: 220, damping: 24, mass: 0.26 };

function assignRef<T>(ref: Ref<T> | undefined, value: T) {
  if (!ref) {
    return;
  }

  if (typeof ref === 'function') {
    ref(value);
    return;
  }

  (ref as { current: T }).current = value;
}

const TiltCard = forwardRef<HTMLDivElement, TiltCardProps>(function TiltCard(
  { children, className, maxTilt = 5 },
  ref,
) {
  const reduceMotion = useReducedMotion() ?? false;
  const canHover = useMediaQuery('(min-width: 1280px) and (hover: hover) and (pointer: fine)');
  const enabled = canHover && !reduceMotion;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rotateX = useSpring(0, springConfig);
  const rotateY = useSpring(0, springConfig);
  const glowOpacity = useSpring(0, { stiffness: 220, damping: 26, mass: 0.3 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.18), transparent 48%)`;
  const [transition, setTransition] = useState('transform 0.5s ease');
  const [wrapperRadius, setWrapperRadius] = useState('1.75rem');

  const syncRadius = useCallback((node?: HTMLDivElement | null) => {
    const target = node ?? containerRef.current;

    if (!target) {
      return;
    }

    const child = target.firstElementChild as HTMLElement | null;

    if (!child) {
      return;
    }

    const nextRadius = window.getComputedStyle(child).borderRadius;

    if (nextRadius) {
      setWrapperRadius(nextRadius);
    }
  }, []);

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      containerRef.current = node;
      assignRef(ref, node);
      syncRadius(node);
    },
    [ref, syncRadius],
  );

  const style = useMemo(
    () => ({
      rotateX: enabled ? rotateX : 0,
      rotateY: enabled ? rotateY : 0,
      transformPerspective: 1000,
      transformStyle: 'preserve-3d' as const,
      willChange: enabled ? 'transform' : 'auto',
      transition,
      borderRadius: wrapperRadius,
    }),
    [enabled, rotateX, rotateY, transition, wrapperRadius],
  );

  useEffect(() => {
    if (!enabled) {
      rotateX.set(0);
      rotateY.set(0);
      glowOpacity.set(0);
    }
  }, [enabled, glowOpacity, rotateX, rotateY]);

  useEffect(() => {
    syncRadius();

    if (!containerRef.current || typeof ResizeObserver === 'undefined') {
      return undefined;
    }

    const observer = new ResizeObserver(() => {
      syncRadius();
    });

    observer.observe(containerRef.current);

    if (containerRef.current.firstElementChild instanceof HTMLElement) {
      observer.observe(containerRef.current.firstElementChild);
    }

    return () => observer.disconnect();
  }, [children, syncRadius]);

  return (
    <motion.div
      ref={setRefs}
      className={`relative isolate ${className ?? ''}`}
      data-cursor="interactive"
      style={style}
      onMouseMove={(event) => {
        if (!enabled) {
          return;
        }

        setTransition('transform 0.08s ease');

        const rect = event.currentTarget.getBoundingClientRect();
        const percentX = ((event.clientX - rect.left) / rect.width) * 100;
        const percentY = ((event.clientY - rect.top) / rect.height) * 100;
        const tiltX = ((event.clientY - rect.top) / rect.height - 0.5) * -maxTilt * 2;
        const tiltY = ((event.clientX - rect.left) / rect.width - 0.5) * maxTilt * 2;

        rotateX.set(tiltX);
        rotateY.set(tiltY);
        glowX.set(percentX);
        glowY.set(percentY);
        glowOpacity.set(0.7);
      }}
      onMouseLeave={() => {
        setTransition('transform 0.5s ease');
        rotateX.set(0);
        rotateY.set(0);
        glowOpacity.set(0);
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: glow, opacity: glowOpacity, borderRadius: wrapperRadius }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
});

export default TiltCard;
