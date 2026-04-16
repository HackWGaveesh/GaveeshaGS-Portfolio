import { motion, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { useMemo, useRef, type ReactNode } from 'react';
import {
  getBlurFadeVariant,
  getClipRevealVariant,
  getFadeInVariant,
  getFadeUpVariant,
  getScaleInVariant,
  getSlideVariant,
  getStaggerContainer,
} from '../lib/motion';

type VariantName = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideLeft' | 'slideRight' | 'clipRevealUp' | 'clipRevealDown' | 'blurFade';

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
  style,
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
      case 'clipRevealUp':
        return getClipRevealVariant(reduceMotion, 'up');
      case 'clipRevealDown':
        return getClipRevealVariant(reduceMotion, 'down');
      case 'blurFade':
        return getBlurFadeVariant(reduceMotion);
      default:
        return getFadeUpVariant(reduceMotion);
    }
  }, [reduceMotion, variant]);

  const visibleVariant =
    typeof variants.visible === 'object' && variants.visible !== null ? variants.visible : {};
  const staggerVisible = getStaggerContainer(reduceMotion, delayChildren).visible;
  const staggerTransition =
    typeof staggerVisible === 'object' && staggerVisible !== null && 'transition' in staggerVisible && typeof staggerVisible.transition === 'object'
      ? (staggerVisible.transition as Record<string, unknown>)
      : {};

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      variants={{
        ...variants,
        visible: {
          ...visibleVariant,
          transition: {
            ...(('transition' in visibleVariant && typeof visibleVariant.transition === 'object'
              ? visibleVariant.transition
              : {}) as Record<string, unknown>),
            ...staggerTransition,
          },
        },
      }}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
