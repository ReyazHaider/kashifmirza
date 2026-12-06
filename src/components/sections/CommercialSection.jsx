import { useState } from 'react';
import { mandate } from '../../data/mandate';
import { SectionLabel } from '../ui/SectionLabel';

const positions = [
  { x: 420, y: 50, labelX: 420, numberY: 18, labelY: 37, anchor: 'middle' },
  { x: 590, y: 220, labelX: 625, numberY: 202, labelY: 222, anchor: 'start' },
  { x: 420, y: 390, labelX: 420, numberY: 438, labelY: 457, anchor: 'middle' },
  { x: 250, y: 220, labelX: 215, numberY: 202, labelY: 222, anchor: 'end' },
];

export function CommercialSection() {
  const [active, setActive] = useState(0);
  const item = mandate[active];

  return (
    <section className="commercial-section section-pad" id="mandate" data-chapter="mandate">
      <SectionLabel number="02" title="Commercial leadership" detail="A connected mandate" />
      <div className="commercial-heading">
        <h2>Four disciplines.<br /><em>One commercial system.</em></h2>
        <p>Strategy, markets, execution and people work best when they move together.</p>
      </div>
      <div className="commercial-model" data-visual="mandate-wheel">
        <svg className="mandate-wheel" viewBox="0 0 840 480" role="group" aria-label="Interactive commercial leadership model">
          <circle className="mandate-wheel__orbit mandate-wheel__orbit--outer" cx="420" cy="220" r="170" />
          <circle className="mandate-wheel__orbit" cx="420" cy="220" r="104" />
          <path className="mandate-wheel__cross" d="M420 50V390M250 220H590" />
          <circle className="mandate-wheel__center" cx="420" cy="220" r="62" />
          <text className="mandate-wheel__center-label" x="420" y="216" textAnchor="middle">COMMERCIAL</text>
          <text className="mandate-wheel__center-label" x="420" y="234" textAnchor="middle">LEADERSHIP</text>
          {mandate.map((entry, index) => {
            const point = positions[index];
            return (
              <g
                key={entry.id}
                className={`mandate-node ${active === index ? 'is-active' : ''}`}
                role="button"
                tabIndex="0"
                aria-label={`${entry.label}: ${entry.description}`}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActive(index);
                  }
                  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') setActive((index + 1) % mandate.length);
                  if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') setActive((index + mandate.length - 1) % mandate.length);
                }}
              >
                <circle className="mandate-node__hit" cx={point.x} cy={point.y} r="23" />
                <circle className="mandate-node__dot" cx={point.x} cy={point.y} r="7" />
                <text className="mandate-node__number" x={point.labelX} y={point.numberY} textAnchor={point.anchor}>0{index + 1}</text>
                <text className="mandate-node__label" x={point.labelX} y={point.labelY} textAnchor={point.anchor}>{entry.label}</text>
              </g>
            );
          })}
        </svg>
        <div className="mandate-mobile-options" aria-label="Commercial leadership disciplines">
          {mandate.map((entry, index) => (
            <button
              className={`mandate-mobile-option ${active === index ? 'is-active' : ''}`}
              key={entry.id}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>{entry.label}
            </button>
          ))}
        </div>
        <div className="mandate-detail" aria-live="polite" aria-atomic="true">
          <span className="mandate-detail__number">0{active + 1}</span>
          <div><h3>{item.label}</h3><p>{item.description}</p></div>
          <span className="mandate-detail__count">0{active + 1}<i> / 04</i></span>
        </div>
      </div>
    </section>
  );
}
