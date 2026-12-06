import { gsap } from './gsapConfig';

const storyEase = 'power3.out';

export function createHeroScene() {
  return gsap.timeline({
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8, pin: false },
  })
    .to('.hero-kicker', { y: -18, opacity: .72, ease: 'none' }, 0)
    .to('.hero-title-line:first-child', { yPercent: -12, ease: 'none' }, 0)
    .to('.hero-title-line:last-child', { yPercent: -8, ease: 'none' }, 0)
    .to('.portrait-shell', { yPercent: -4, ease: 'none' }, 0);
}

export function createChapterScenes() {
  const chapters = gsap.utils.toArray('[data-chapter]');
  chapters.forEach((chapter) => {
    const heading = chapter.querySelector('.career-intro, .commercial-heading, .impact-overview, .practice-heading, .leadership-heading, .market-heading');
    if (!heading) return;
    gsap.fromTo(heading,
      { y: 22, opacity: .78 },
      {
        y: 0,
        opacity: 1,
        duration: .8,
        ease: storyEase,
        scrollTrigger: { trigger: chapter, start: 'top 76%', once: true },
      },
    );
  });
}

export function createCareerTimelineScene() {
  const path = document.querySelector('.career-thread__path');
  if (!path) return null;
  const length = path.getTotalLength();
  gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
  return gsap.to(path, {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.career-journey__timeline',
      start: 'top 72%',
      end: 'bottom 42%',
      scrub: .6,
    },
  });
}

export function createDiagramScenes() {
  const paths = gsap.utils.toArray('.trajectory-rail__path, .practice-sequence__path');
  paths.forEach((path) => {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: path.closest('.trajectory-rail, .practice-sequence'),
        start: 'top 84%',
        end: 'top 42%',
        scrub: .55,
      },
    });
  });
}
