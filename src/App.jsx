import { useEffect, useRef } from 'react';
import { Navigation } from './components/navigation/Navigation';
import { Hero } from './components/hero/Hero';
import { StorySection } from './components/sections/StorySection';
import { ImpactSection } from './components/sections/ImpactSection';
import { ApproachSection } from './components/sections/ApproachSection';
import { IndustrySection } from './components/sections/IndustrySection';
import { Footer } from './components/footer/Footer';
import { setupProgressTrigger, refreshScrollTrigger } from './motion/gsapConfig';
import { createHeroEntrance, createHeroScene, createSectionScenes, createCareerCardScenes } from './motion/scenes';
import { createFooterScene } from './motion/footerScene';

export default function App() {
  const page = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = { revert: () => {} };
    const timerCleanup = refreshScrollTrigger();

    if (!reduceMotion) {
      const heroEntrance = createHeroEntrance();
      createHeroScene();
      const sectionTimelines = createSectionScenes();
      createCareerCardScenes();
      const footerTimeline = createFooterScene();

      return () => {
        heroEntrance.kill();
        timerCleanup();
        ctx.revert();
        sectionTimelines.forEach((timeline) => timeline.kill());
        footerTimeline.kill();
      };
    }

    setupProgressTrigger();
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
