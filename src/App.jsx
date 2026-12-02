import { useEffect, useRef } from 'react';
import { Navigation } from './components/navigation/Navigation';
import { Hero } from './components/hero/Hero';
import { StorySection } from './components/sections/StorySection';
import { ImpactSection } from './components/sections/ImpactSection';
import { ApproachSection } from './components/sections/ApproachSection';
import { IndustrySection } from './components/sections/IndustrySection';
import { Footer } from './components/footer/Footer';
import { gsap, setupProgressTrigger, refreshScrollTrigger } from './motion/gsapConfig';
import { createHeroScene, createSectionScenes, createCareerCardScenes } from './motion/scenes';
import { createFooterScene } from './motion/footerScene';

export default function App() {
  const page = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timerCleanup = refreshScrollTrigger();
    const ctx = gsap.context(() => {
      setupProgressTrigger();
      if (!reduceMotion) {
        createHeroScene();
        createSectionScenes();
        createCareerCardScenes();
        createFooterScene();
      }
    }, page);

    return () => {
      timerCleanup();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={page}>
      <div className="progress-bar" />
      <Navigation />
      <Hero />
      <StorySection />
      <ImpactSection />
      <ApproachSection />
      <IndustrySection />
      <Footer />
    </main>
  );
}
