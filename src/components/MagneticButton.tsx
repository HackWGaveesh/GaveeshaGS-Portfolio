import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface MagneticButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
}

export default function MagneticButton({
  children,
  className,
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLButtonElement | null>(null);

  return (
    <motion.button
      ref={ref}
      className={className}
      onMouseMove={(event) => {
        if (!reduceMotion && ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const offsetX = event.clientX - rect.left - rect.width / 2;
          const offsetY = event.clientY - rect.top - rect.height / 2;
          event.currentTarget.style.transform = `translate(${offsetX * 0.12}px, ${offsetY * 0.12}px)`;
        }

        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = '';
        onMouseLeave?.(event);
      }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
