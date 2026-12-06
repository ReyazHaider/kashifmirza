import { gsap } from './gsapConfig';

export function createFooterScene() {
  return gsap.timeline({
    scrollTrigger: { trigger: '.footer', start: 'top 90%', end: 'top 35%', scrub: .6 },
  })
    .fromTo('.footer-name span', { yPercent: 10, opacity: .7 }, { yPercent: 0, opacity: 1, ease: 'none' })
    .fromTo('.footer-cta', { y: 12, opacity: .72 }, { y: 0, opacity: 1, ease: 'none' }, 0);
}
