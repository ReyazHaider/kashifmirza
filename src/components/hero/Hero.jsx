import { ArrowDown } from 'lucide-react';
import { HeroPortrait } from './HeroPortrait';
import { profile } from '../../data/profile';
import { mandate } from '../../data/mandate';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-backdrop" aria-hidden="true">{profile.heroDescriptor}</div>
      <div className="hero-content">
        <p className="eyebrow hero-kicker"><span className="dot" /> {profile.eyebrow}</p>
        <h1 className="hero-title" aria-label="Senior pharmaceutical and healthcare commercial leader">
          <span className="hero-title-line">Pharmaceutical</span>
          <span className="hero-title-line hero-title-role">&amp; healthcare<br className="hero-mobile-break" /> <em>commercial leader.</em></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">{profile.introduction}</p>
          <div className="hero-actions"><a className="circle-link" href="#career"><ArrowDown /><span className="sr-only">Read About Me</span></a><span>Read About Me</span></div>
        </div>
        <ul className="hero-mandate" aria-label="Leadership mandate">
          {mandate.map((item, index) => <li key={item.id}><span>0{index + 1}</span>{item.label}</li>)}
        </ul>
      </div>
      <HeroPortrait />
    </section>
  );
}
