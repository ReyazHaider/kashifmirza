import { useEffect, useRef } from 'react';
import { Navigation } from './components/navigation/Navigation';
import { Hero } from './components/hero/Hero';
import { StorySection } from './components/sections/StorySection';
import { ImpactSection } from './components/sections/ImpactSection';
import { CommercialSection } from './components/sections/CommercialSection';
import { CommercialPracticeSection } from './components/sections/CommercialPracticeSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { MarketSection } from './components/sections/MarketSection';
import { Footer } from './components/footer/Footer';
import { gsap, setupProgressTrigger, refreshScrollTrigger } from './motion/gsapConfig';
import { createHeroScene, createChapterScenes, createCareerTimelineScene, createDiagramScenes } from './motion/scenes';
import { createFooterScene } from './motion/footerScene';

export default function App() {
  const page = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timerCleanup = refreshScrollTrigger();
    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        setupProgressTrigger();
        createHeroScene();
        createChapterScenes();
        createCareerTimelineScene();
        createDiagramScenes();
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
      <CommercialSection />
      <ImpactSection />
      <CommercialPracticeSection />
      <LeadershipSection />
      <MarketSection />
      <Footer />
    </main>
  );
}
