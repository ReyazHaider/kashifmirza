import { gsap } from './gsapConfig';

export function createHeroEntrance() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return gsap.timeline({ delay: reduceMotion ? 0 : .08 })
    .from('.hero-kicker', { y: reduceMotion ? 0 : 12, opacity: 0, duration: reduceMotion ? 0 : .45, ease: 'power3.out' })
    .from('.hero-title-line', { y: reduceMotion ? 0 : 32, opacity: 0, duration: reduceMotion ? 0 : .65, stagger: .08, ease: 'power4.out' }, '-=.3')
    .from('.hero-copy, .hero-actions', { y: reduceMotion ? 0 : 14, opacity: 0, duration: reduceMotion ? 0 : .45, stagger: .06, ease: 'power3.out' }, '-=.35')
    .from('.portrait-shell', { y: reduceMotion ? 0 : 18, opacity: 0.88, duration: reduceMotion ? 0 : .7, ease: 'power3.out' }, '-=.55');
}

export function createHeroScene() {
  return gsap.timeline({
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1, pin: false, pinSpacing: false },
  })
    .to('.hero-kicker', { y: -52, ease: 'none' }, 0)
    .to('.hero-title-line:first-child', { yPercent: -58, xPercent: -4, ease: 'none' }, 0)
    .to('.hero-title-line:last-child', { yPercent: -44, xPercent: 5, ease: 'none' }, 0)
    .to('.hero-copy', { y: -28, ease: 'none' }, 0)
    .to('.portrait-shell', { yPercent: -10, scale: 1.04, ease: 'none' }, 0);

}

export function createSectionScenes() {
  const timelines = [];

  timelines.push(gsap.timeline({ scrollTrigger: { trigger: '.intro', start: 'top 92%', end: 'top 20%', scrub: 1 } })
    .fromTo('.intro', { clipPath: 'inset(9% 0 0 0)', y: 70 }, { clipPath: 'inset(0% 0 0 0)', y: 0, ease: 'none' })
    .from('.intro-grid h2', { y: 90, opacity: .2, ease: 'none' }, 0));

  timelines.push(gsap.timeline({ scrollTrigger: { trigger: '.impact', start: 'top 94%', end: 'top 22%', scrub: 1 } })
    .fromTo('.impact', { clipPath: 'inset(7% 0 0 0)', y: 45 }, { clipPath: 'inset(0% 0 0 0)', y: 0, ease: 'none' })
    .from('.impact-heading h2', { y: 85, opacity: .15, ease: 'none' }, 0));

  timelines.push(gsap.timeline({ scrollTrigger: { trigger: '.approach', start: 'top 96%', end: 'top 18%', scrub: 1 } })
    .fromTo('.approach', { clipPath: 'inset(8% 0 0 0)', y: 55 }, { clipPath: 'inset(0% 0 0 0)', y: 0, ease: 'none' })
    .from('.giant-quote', { y: 110, scale: .96, opacity: .15, ease: 'none' }, 0));

  timelines.push(gsap.timeline({ scrollTrigger: { trigger: '.industry', start: 'top 96%', end: 'top 18%', scrub: 1 } })
    .fromTo('.industry', { clipPath: 'inset(8% 0 0 0)', y: 55 }, { clipPath: 'inset(0% 0 0 0)', y: 0, ease: 'none' })
    .from('.industry-heading h2', { y: 80, opacity: .15, ease: 'none' }, 0));

  return timelines;
}

export function createCareerCardScenes() {
  gsap.utils.toArray('.duo-card').forEach((card, i) => {
    gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 92%', end: 'top 42%', scrub: 1 } })
      .fromTo(card, { y: 150 - i * 18, rotateX: 13, scale: .94 }, { y: 0, rotateX: 0, scale: 1, ease: 'none' });
  });
}
