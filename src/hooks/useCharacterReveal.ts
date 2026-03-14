import { useLayoutEffect, type RefObject } from 'react';
import { useReducedMotion } from 'framer-motion';
import SplitType from 'split-type';
import { ensureGsapPlugins, gsap } from '../lib/gsap';

interface CharacterRevealOptions {
  start?: string;
  once?: boolean;
  stagger?: number;
  y?: number;
  rotateX?: number;
  duration?: number;
  delay?: number;
}

export function useCharacterReveal(
  ref: RefObject<HTMLElement | null>,
  {
    start = 'top 82%',
    once = true,
    stagger = 0.03,
    y = 40,
    rotateX = -30,
    duration = 0.75,
    delay = 0,
  }: CharacterRevealOptions = {},
) {
  const reduceMotion = useReducedMotion() ?? false;

  useLayoutEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    ensureGsapPlugins();

    if (reduceMotion) {
      gsap.set(element, { clearProps: 'all', opacity: 1, y: 0 });
      return undefined;
    }

    const split = new SplitType(element, { types: 'chars,words', tagName: 'span' });
    const chars = split.chars ?? [];

    if (chars.length === 0) {
      return () => split.revert();
    }

    gsap.set(element, { perspective: 1000 });
    gsap.set(chars, {
      opacity: 0,
      y,
      rotateX,
      transformOrigin: '50% 100%',
      willChange: 'transform, opacity',
    });

    const tween = gsap.to(chars, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start,
        once,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
      gsap.set(element, { clearProps: 'perspective' });
    };
  }, [delay, duration, once, reduceMotion, ref, rotateX, stagger, start, y]);
}
