import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';

type CommonProps = {
  radius?: number;
  strength?: number;
  className?: string;
  children: ReactNode;
};

type MagneticAnchorProps = CommonProps &
  Omit<HTMLMotionProps<'a'>, 'children'> & {
    as: 'a';
  };

type MagneticButtonProps = CommonProps &
  Omit<HTMLMotionProps<'button'>, 'children'> & {
    as?: 'button';
  };

type Props = MagneticAnchorProps | MagneticButtonProps;

export default function MagneticButton({
  as = 'button',
  radius = 60,
  strength = 0.12,
  className,
  children,
  ...rest
}: Props) {
  const reduceMotion = useReducedMotion() ?? false;
  const canHover = useMediaQuery('(min-width: 1280px) and (hover: hover) and (pointer: fine)');
  const enabled = canHover && !reduceMotion;
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.2 });

  const handleMove = (clientX: number, clientY: number) => {
    const element = ref.current;

    if (!enabled || !element) {
      x.set(0);
      y.set(0);
      return;
    }

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < radius) {
      x.set(deltaX * strength);
      y.set(deltaY * strength);
      return;
    }

    x.set(0);
    y.set(0);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  if (as === 'a') {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={className}
        style={{ x: springX, y: springY }}
        data-cursor="interactive"
        whileTap={enabled ? { scale: 0.98 } : undefined}
        onMouseMove={(event) => handleMove(event.clientX, event.clientY)}
        onMouseLeave={reset}
        {...(rest as Omit<MagneticAnchorProps, keyof CommonProps>)}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={className}
      style={{ x: springX, y: springY }}
      data-cursor="interactive"
      whileTap={enabled ? { scale: 0.98 } : undefined}
      onMouseMove={(event) => handleMove(event.clientX, event.clientY)}
      onMouseLeave={reset}
      {...(rest as Omit<MagneticButtonProps, keyof CommonProps>)}
    >
      {children}
    </motion.button>
  );
}
