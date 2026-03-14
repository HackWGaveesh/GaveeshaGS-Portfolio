import type { Transition, Variants } from 'framer-motion';

export const springTransition: Transition = {
  type: 'spring',
  stiffness: 100,
  damping: 20,
};

export function getEnterTransition(reduceMotion: boolean, duration = 0.5): Transition {
  return reduceMotion ? { duration: 0 } : { duration, ease: 'easeOut' };
}

export function getStaggerContainer(reduceMotion: boolean, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: reduceMotion
        ? { duration: 0 }
        : {
            staggerChildren: 0.1,
            delayChildren,
          },
    },
  };
}

export function getFadeUpVariant(reduceMotion: boolean, distance = 30): Variants {
  return {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : distance,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: getEnterTransition(reduceMotion, 0.55),
    },
  };
}

export function getFadeInVariant(reduceMotion: boolean): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: getEnterTransition(reduceMotion, 0.45),
    },
  };
}

export function getScaleInVariant(reduceMotion: boolean): Variants {
  return {
    hidden: {
      opacity: 0,
      scale: reduceMotion ? 1 : 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: getEnterTransition(reduceMotion, 0.45),
    },
  };
}

export function getSlideVariant(
  reduceMotion: boolean,
  direction: 'left' | 'right',
): Variants {
  const distance = direction === 'left' ? -36 : 36;

  return {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : distance,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: getEnterTransition(reduceMotion, 0.55),
    },
  };
}
