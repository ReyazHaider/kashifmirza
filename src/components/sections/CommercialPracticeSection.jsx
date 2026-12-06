import { useState } from 'react';
import { SectionLabel } from '../ui/SectionLabel';

const lenses = [
  {
    id: 'market',
    label: 'Market development',
    question: 'Where can the market grow?',
    steps: ['Understand the market', 'Choose the opportunity', 'Develop the plan', 'Review progress'],
  },
  {
    id: 'sales',
    label: 'Sales strategy & execution',
    question: 'How does strategy reach the field?',
    steps: ['Set direction', 'Align the field', 'Execute consistently', 'Learn and adjust'],
  },
  {
    id: 'people',
    label: 'People leadership',
    question: 'What helps teams perform?',
    steps: ['Listen closely', 'Build shared focus', 'Develop capability', 'Recognize progress'],
  },
];

export function CommercialPracticeSection() {
  const [active, setActive] = useState(0);
  const lens = lenses[active];

  return (
    <section className="practice-section section-pad" id="practice" data-chapter="practice">
      <SectionLabel number="04" title="Commercial practice" detail="A working leadership model" />
      <div className="practice-heading">
        <h2>Move from<br /><em>insight to action.</em></h2>
        <p>A practical lens for connecting market understanding, sales execution and people leadership.</p>
      </div>
      <div className="practice-tabs" role="tablist" aria-label="Commercial leadership lenses">
        {lenses.map((item, index) => (
          <button
            key={item.id}
            id={`practice-tab-${item.id}`}
            className={`practice-tab ${active === index ? 'is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="practice-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                const next = (index + 1) % lenses.length;
                setActive(next);
                document.getElementById(`practice-tab-${lenses[next].id}`)?.focus();
              }
              if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                const next = (index + lenses.length - 1) % lenses.length;
                setActive(next);
                document.getElementById(`practice-tab-${lenses[next].id}`)?.focus();
              }
            }}
          >
            <span>0{index + 1}</span>{item.label}
          </button>
        ))}
      </div>
      <div className="practice-panel" id="practice-panel" role="tabpanel" aria-labelledby={`practice-tab-${lens.id}`}>
        <div className="practice-panel__question"><span className="eyebrow">The question</span><h3>{lens.question}</h3></div>
        <div className="practice-sequence" aria-label={`${lens.steps.join(', ')}`}>
          <svg className="practice-sequence__svg" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="practice-sequence__path" d="M20 60H980" />
          </svg>
          {lens.steps.map((step, index) => (
            <div className="practice-step" key={step}>
              <span className="practice-step__dot">0{index + 1}</span>
              <span className="practice-step__label">{step}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="practice-footnote">Working model · illustrative framework, not a quantified case study.</p>
    </section>
  );
}
