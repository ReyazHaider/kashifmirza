import { useState } from 'react';
import { leadershipPrinciples, leadershipStatement } from '../../data/leadership';
import { SectionLabel } from '../ui/SectionLabel';

export function LeadershipSection() {
  const [active, setActive] = useState(0);
  const principle = leadershipPrinciples[active];

  return (
    <section className="leadership-section section-pad" id="leadership" data-chapter="leadership">
      <SectionLabel number="05" title="Leadership philosophy" detail="How the work gets done" />
      <div className="leadership-heading">
        <p className="eyebrow">A principle to begin with</p>
        <h2>{leadershipStatement.split(' before ')[0]}<br /><em>before {leadershipStatement.split(' before ')[1]}.</em></h2>
      </div>
      <div className="leadership-model" data-visual="leadership-wheel">
        <svg className="leadership-wheel__lines" viewBox="0 0 600 420" aria-hidden="true">
          <circle cx="300" cy="210" r="136" />
          <path d="M300 74V346M164 210H436" />
        </svg>
        <div className="leadership-wheel__center"><span>LEADERSHIP</span><strong>with purpose</strong></div>
        {leadershipPrinciples.map((item, index) => (
          <button
            className={`leadership-node leadership-node--${index + 1} ${active === index ? 'is-active' : ''}`}
            key={item.id}
            type="button"
            aria-pressed={active === index}
            aria-controls="leadership-detail"
            onClick={() => setActive(index)}
          >
            <span>{item.number}</span>{item.label}
          </button>
        ))}
      </div>
      <div className="leadership-detail" id="leadership-detail" aria-live="polite" aria-atomic="true">
        <span className="leadership-detail__number">{principle.number}</span>
        <div><h3>{principle.label}</h3><p>{principle.detail}</p></div>
        <span className="leadership-detail__count" aria-label={`Principle ${active + 1} of 4`}>0{active + 1}<i> / 04</i></span>
      </div>
    </section>
  );
}
