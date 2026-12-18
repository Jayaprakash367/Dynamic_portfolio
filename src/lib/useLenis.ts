import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

let lenisInstance: Lenis | null = null;

export function useLenis() {
  useEffect(() => {
    const finePointer = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;

    function destroy() {
      cancelAnimationFrame(frame);
      lenisInstance?.destroy();
      lenisInstance = null;
    }

    function setup() {
      destroy();
      if (!finePointer.matches) return;
      const lenis = new Lenis({ lerp: .13, smoothWheel: true });
      lenisInstance = lenis;
      function raf(time: number) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      }
      frame = requestAnimationFrame(raf);
    }

    setup();
    finePointer.addEventListener('change', setup);
    return () => {
      finePointer.removeEventListener('change', setup);
      destroy();
    };
  }, []);
}

export function scrollLenisTo(targetId: string) {
  const el = document.getElementById(targetId.replace(/^#/, ''));
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: -80, duration: 1.2 });
  else el.scrollIntoView();
}
