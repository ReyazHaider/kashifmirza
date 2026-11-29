import { ArrowDown } from 'lucide-react';
import { profile } from '../../data/profile';
import { HeroPortrait } from './HeroPortrait';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-backdrop" aria-hidden="true">KASHIF</div>
      <div className="hero-content">
        <p className="eyebrow hero-kicker"><span className="dot" /> {profile.eyebrow}</p>
        <h1 className="hero-title" aria-label="Kashif Mirza">
          <span className="hero-title-line">Kashif Mirza</span>
          <span className="hero-title-line hero-title-role">Pharmaceutical<br /><em>Sales &amp; Business Leader</em></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">25+ years of experience driving healthcare growth, developing markets and building high-performing teams.</p>
          <div className="hero-actions"><a className="circle-link" href="#story" aria-label="Scroll to story"><ArrowDown /></a><span>Discover the story</span></div>
        </div>
      </div>
      <HeroPortrait />
    </section>
  );
}
