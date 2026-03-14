import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from '../hooks/useLenis';

let registered = false;
let lenisScrollSyncAttached = false;

export function ensureGsapPlugins() {
  if (registered || typeof window === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.scrollerProxy(document.body, {
    scrollTop(value?: number) {
      if (arguments.length && value !== undefined) {
        getLenis()?.scrollTo(value, { immediate: true });
      }

      return getLenis()?.scroll ?? window.scrollY;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: document.body.style.transform ? 'transform' : 'fixed',
  });

  registered = true;
}

export function refreshScrollTriggerOnLenis() {
  ensureGsapPlugins();

  const lenis = getLenis();

  if (lenis && !lenisScrollSyncAttached) {
    lenis.on('scroll', ScrollTrigger.update);
    lenisScrollSyncAttached = true;
  }

  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger };
