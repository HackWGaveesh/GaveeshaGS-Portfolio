import { useEffect } from 'react';
import { getLenis } from './useLenis';

export function useBodyScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) {
      return undefined;
    }

    const lenis = getLenis();
    const { overflow: bodyOverflow, overscrollBehavior: bodyOverscroll } = document.body.style;
    const { overflow: htmlOverflow, overscrollBehavior: htmlOverscroll } =
      document.documentElement.style;

    lenis?.stop();
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.body.style.overscrollBehavior = bodyOverscroll;
      document.documentElement.style.overflow = htmlOverflow;
      document.documentElement.style.overscrollBehavior = htmlOverscroll;
      lenis?.start();
    };
  }, [active]);
}
