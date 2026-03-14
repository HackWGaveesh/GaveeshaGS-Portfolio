import Lenis from '@studio-freight/lenis';
import { useEffect, useState } from 'react';

export interface LenisScrollState {
  scroll: number;
  limit: number;
  progress: number;
  velocity: number;
  direction: number;
}

export interface ScrollToSectionOptions {
  offset?: number;
  immediate?: boolean;
  duration?: number;
  lock?: boolean;
  force?: boolean;
  sweep?: boolean;
  extraDelay?: number;
}

type ScrollListener = (state: LenisScrollState) => void;

let lenisInstance: Lenis | null = null;
let currentState: LenisScrollState = {
  scroll: 0,
  limit: 1,
  progress: 0,
  velocity: 0,
  direction: 1,
};

const listeners = new Set<ScrollListener>();
let nativeCleanup: (() => void) | null = null;

function emitScrollState() {
  listeners.forEach((listener) => listener(currentState));
}

function syncNativeScrollListener() {
  if (typeof window === 'undefined') {
    return;
  }

  if (lenisInstance || listeners.size === 0) {
    nativeCleanup?.();
    nativeCleanup = null;
    return;
  }

  if (nativeCleanup) {
    return;
  }

  let previousScroll = window.scrollY;

  const handleScroll = () => {
    const scroll = window.scrollY;

    currentState = {
      ...normalizeScrollState(),
      velocity: scroll - previousScroll,
      direction: scroll >= previousScroll ? 1 : -1,
    };
    previousScroll = scroll;
    emitScrollState();
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll);

  nativeCleanup = () => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', handleScroll);
  };
}

function normalizeScrollState(payload?: {
  scroll?: number;
  limit?: number;
  velocity?: number;
  direction?: number;
}): LenisScrollState {
  const scroll = payload?.scroll ?? window.scrollY ?? 0;
  const limit =
    payload?.limit ??
    Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const progress = limit > 0 ? Math.min(Math.max(scroll / limit, 0), 1) : 0;

  return {
    scroll,
    limit,
    progress,
    velocity: payload?.velocity ?? 0,
    direction: payload?.direction ?? 1,
  };
}

export function initLenis() {
  currentState = normalizeScrollState();
  syncNativeScrollListener();
  emitScrollState();
  return null;
}

export function destroyLenis() {
  if (!lenisInstance) {
    return;
  }

  lenisInstance.destroy();
  lenisInstance = null;
  currentState = normalizeScrollState();
  syncNativeScrollListener();
  emitScrollState();
}

export function getLenis() {
  return lenisInstance;
}

export function getLenisScrollState() {
  return currentState;
}

export function subscribeToLenisScroll(listener: ScrollListener) {
  listeners.add(listener);
  syncNativeScrollListener();
  listener(currentState);

  return () => {
    listeners.delete(listener);
    syncNativeScrollListener();
  };
}

export function scrollToSection(
  id: string,
  {
    offset,
    immediate = false,
    duration,
    lock,
    force,
    sweep: _sweep = false,
    extraDelay: _extraDelay = 80,
  }: ScrollToSectionOptions = {},
) {
  const target = document.getElementById(id);

  if (!target) {
    return;
  }

  const resolvedOffset = offset ?? 0;

  const run = () => {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, {
        offset: resolvedOffset,
        immediate,
        duration,
        lock,
        force,
      });
      return;
    }

    const top = Math.max(window.scrollY + target.getBoundingClientRect().top + resolvedOffset, 0);
    window.scrollTo({
      top,
      behavior: immediate ? 'auto' : 'smooth',
    });
  };

  run();
}

export function scrollToPosition(
  target: number | HTMLElement,
  {
    immediate = false,
    duration,
    lock,
    force,
  }: Omit<ScrollToSectionOptions, 'offset' | 'sweep' | 'extraDelay'> = {},
) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      immediate,
      duration,
      lock,
      force,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
    return;
  }

  target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
}

export function useLenis() {
  const [instance, setInstance] = useState<Lenis | null>(() => lenisInstance);

  useEffect(() => {
    setInstance(lenisInstance);

    return subscribeToLenisScroll(() => {
      setInstance(lenisInstance);
    });
  }, []);

  return instance;
}
