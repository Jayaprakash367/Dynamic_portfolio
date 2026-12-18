import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function animateAbout(root: HTMLElement) {
  const media = gsap.matchMedia(root);
  const frame = root.querySelector<HTMLElement>('.about-frame')!;
  const pan = root.querySelector<HTMLElement>('.about-pan')!;
  const image = frame.querySelector('img')!;

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const once = (selector: string) => ({
      trigger: root.querySelector(selector),
      start: 'top 94%',
      once: true,
    });
    const defaults = { duration: .8, ease: 'power3.out' };
    gsap.timeline({ scrollTrigger: once('.about-title'), defaults })
      .from('.about-title p', { opacity: 0, duration: .5 })
      .from('.about-title h2 > span > *', { yPercent: 110, stagger: .1 }, .16);

    gsap.timeline({ scrollTrigger: once('.about-photo'), defaults })
      .from(frame, { clipPath: 'inset(0 0 100% 0)', duration: 1.1 }, .08)
      .from(image, { scale: 1.06, duration: 1.3 }, .08)
      .from('.about-photo figcaption', { opacity: 0, y: 8 }, .42);

    gsap.from('.about-bio p', {
      ...defaults, scrollTrigger: once('.about-bio'), y: 16, opacity: 0, stagger: .1, delay: .25,
    });
    gsap.from('.about-numbers dd span', {
      ...defaults, scrollTrigger: once('.about-numbers'), yPercent: 105, stagger: .09,
    });
    gsap.from('.about-index h3, .about-field', {
      ...defaults, scrollTrigger: once('.about-index'), opacity: 0, y: 15, stagger: .085,
    });
    gsap.from('.about-close p, .about-close a', {
      ...defaults, scrollTrigger: once('.about-close'), opacity: 0, y: 12, stagger: .09,
    });
  });

  media.add('(min-width: 961px) and (min-height: 680px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    // Scroll and pointer transforms live on separate layers to keep the crop stable.
    gsap.fromTo('.about-drift', { yPercent: -1.1 }, {
      yPercent: 1.1,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: .45 },
    });
    const moveX = gsap.quickTo(pan, 'x', { duration: .55, ease: 'power3.out' });
    const moveY = gsap.quickTo(pan, 'y', { duration: .55, ease: 'power3.out' });
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = frame.getBoundingClientRect();
      moveX(((event.clientX - rect.left) / rect.width - .5) * 12);
      moveY(((event.clientY - rect.top) / rect.height - .5) * 12);
    };
    const reset = () => { moveX(0); moveY(0); };
    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerleave', reset);
    return () => {
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerleave', reset);
    };
  });
  return () => media.revert();
}
