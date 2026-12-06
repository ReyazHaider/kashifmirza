import { useState } from 'react';
import { career } from '../../data/career';

function CareerStop({ item, index, selected, onSelect }) {
  const selectWithKeyboard = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(index);
    }
  };

  return (
    <li className={`career-stop ${selected ? 'is-selected' : ''}`}>
      <button
        className="career-stop__button"
        type="button"
        aria-pressed={selected}
        aria-controls="career-detail"
        onClick={() => onSelect(index)}
        onKeyDown={selectWithKeyboard}
      >
        <span className="career-stop__number">0{index + 1}</span>
        <span className="career-stop__company">{item.company || 'Current role'}</span>
        <span className="career-stop__role">{item.role}</span>
        <span className="career-stop__period">{item.period || 'Earlier career'}</span>
      </button>
    </li>
  );
}

export function CareerJourney() {
  const [selected, setSelected] = useState(career.length - 1);
  const item = career[selected];

  return (
    <div className="career-journey">
      <div className="career-journey__timeline">
        <svg className="career-thread" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
          <path className="career-thread__path" d="M20 0V1000" />
        </svg>
        <ol className="career-stops" aria-label="Career progression, in sequence">
          {career.map((stop, index) => (
            <CareerStop
              key={stop.id}
              item={stop}
              index={index}
              selected={selected === index}
              onSelect={setSelected}
            />
          ))}
        </ol>
        <p className="career-journey__note">Career sequence · earlier role dates not supplied</p>
      </div>

      <aside className="career-detail" id="career-detail" aria-live="polite" aria-atomic="true">
        <p className="eyebrow career-detail__eyebrow">Career chapter / 0{selected + 1}</p>
        <h3>{item.role}</h3>
        {item.company && <p className="career-detail__company">{item.company}</p>}
        {item.period && <p className="career-detail__period">{item.period}</p>}
        {item.summary && <p className="career-detail__summary">{item.summary}</p>}
        <span className="career-detail__index">0{selected + 1}<i> / 0{career.length}</i></span>
      </aside>
    </div>
  );
}
