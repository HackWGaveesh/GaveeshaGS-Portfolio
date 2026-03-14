import { motion, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { useMemo, useRef, type ReactNode } from 'react';
import {
  getFadeInVariant,
  getFadeUpVariant,
  getScaleInVariant,
  getSlideVariant,
  getStaggerContainer,
} from '../lib/motion';

type VariantName = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideLeft' | 'slideRight';

interface AnimatedSectionProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  variant?: VariantName;
  delayChildren?: number;
  amount?: number;
  once?: boolean;
}

export default function AnimatedSection({
  children,
  className,
  variant = 'fadeUp',
  delayChildren = 0,
  amount = 0.2,
  once = true,
  ...rest
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const isInView = useInView(ref, { once, amount });

  const variants = useMemo(() => {
    switch (variant) {
      case 'fadeIn':
        return getFadeInVariant(reduceMotion);
      case 'scaleIn':
        return getScaleInVariant(reduceMotion);
      case 'slideLeft':
        return getSlideVariant(reduceMotion, 'left');
      case 'slideRight':
        return getSlideVariant(reduceMotion, 'right');
      default:
        return getFadeUpVariant(reduceMotion);
    }
  }, [reduceMotion, variant]);

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={getStaggerContainer(reduceMotion, delayChildren)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      {...rest}
    >
      <motion.div variants={variants}>{children}</motion.div>
    </motion.div>
  );
}
