import { gsap } from './gsapConfig';

export function createFooterScene() {
  return gsap.timeline({
    scrollTrigger: { trigger: '.footer', start: 'top 92%', end: 'bottom 58%', scrub: 1 },
  })
    .fromTo('.footer', { clipPath: 'inset(12% 0 0 0)', y: 70 }, { clipPath: 'inset(0% 0 0 0)', y: 0, ease: 'none' })
    .to('.footer-name span', { clipPath: 'inset(0% 0 0 0)', y: 0, stagger: .12, ease: 'none' }, .08)
    .from('.footer-cta, .footer-bottom', { y: 32, opacity: .15, ease: 'none' }, .35);
}
