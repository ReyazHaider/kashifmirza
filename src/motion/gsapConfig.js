import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function refreshScrollTrigger(delay = 450) {
  const timer = window.setTimeout(() => ScrollTrigger.refresh(), delay);
  return () => window.clearTimeout(timer);
}

export function setupProgressTrigger() {
  return gsap.to('.progress-bar', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: .2 },
  });
}

export { gsap, ScrollTrigger };
