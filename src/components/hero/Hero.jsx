import { ArrowDown } from 'lucide-react';
import { HeroPortrait } from './HeroPortrait';
import { profile } from '../../data/profile';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-backdrop" aria-hidden="true">{profile.heroDescriptor}</div>
      <div className="hero-content">
        <p className="eyebrow hero-kicker"><span className="dot" /> Mohammad Kashif Ali Mirza</p>
        <h1 className="hero-title" aria-label="Pharmaceutical Sales and Business Leader">
          <span className="hero-title-line">Pharmaceutical</span>
          <span className="hero-title-line hero-title-role">sales &amp; <em>business leader.</em></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">25+ years of experience driving healthcare growth, developing markets and building high-performing teams.</p>
          <div className="hero-actions"><a className="circle-link" href="#about"><ArrowDown /><span className="sr-only">Read About Me</span></a><span>Read About Me</span></div>
        </div>
      </div>
      <HeroPortrait />
    </section>
  );
}
