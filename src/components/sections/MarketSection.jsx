import { useState } from 'react';
import { marketContext, therapeuticAreas } from '../../data/market';
import { SectionLabel } from '../ui/SectionLabel';

const positions = [
  'market-node--north',
  'market-node--east',
  'market-node--south',
  'market-node--west',
];

export function MarketSection() {
  const [active, setActive] = useState(0);
  const current = marketContext[active];

  return (
    <section className="market-section section-pad" id="markets" data-chapter="markets">
      <SectionLabel number="06" title="Market perspective" detail="Pharma · healthcare · growth" />
      <div className="market-heading">
        <h2>Commercial leadership<br />in a <em>healthcare context.</em></h2>
        <p>Pharmaceutical and healthcare leadership grounded in 25+ years of commercial experience.</p>
      </div>
      <div className="market-ecosystem" data-visual="market-ecosystem">
        <svg className="market-ecosystem__lines" viewBox="0 0 600 420" aria-hidden="true">
          <circle cx="300" cy="210" r="145" />
          <circle cx="300" cy="210" r="98" />
          <path d="M300 65V355M155 210H445" />
        </svg>
        <div className="market-ecosystem__center"><span>PHARMA</span><strong>healthcare</strong></div>
        {marketContext.map((item, index) => (
          <button
            className={`market-node ${positions[index]} ${active === index ? 'is-active' : ''}`}
            key={item.id}
            type="button"
            aria-pressed={active === index}
            aria-controls="market-detail"
            onClick={() => setActive(index)}
          >
            <span className="market-node__dot" />{item.label}
          </button>
        ))}
      </div>
      <div className="market-detail" id="market-detail" aria-live="polite" aria-atomic="true">
        <span className="eyebrow">Focus / 0{active + 1}</span>
        <h3>{current.label}</h3>
        <p>{current.detail}</p>
      </div>
      {therapeuticAreas.length > 0 && (
        <ul className="market-tags" aria-label="Therapeutic areas">
          {therapeuticAreas.map((area) => <li key={area.id}>{area.label}</li>)}
        </ul>
      )}
    </section>
  );
}
