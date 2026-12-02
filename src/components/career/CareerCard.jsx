import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function CareerCard({ item, index }) {
  const [open, setOpen] = useState(false);

  const panelId = `career-panel-${index}`;

  return (
    <article className={`duo-card ${open ? 'is-open' : ''}`}>
      <button className="duo-toggle" type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
        <span className="duo-head"><span className="duo-number">0{index + 1}</span><span className="duo-icon" aria-hidden="true"><ArrowUpRight size={14} /></span></span>
        <span className="duo-main">
          <span className="duo-company">{item.company}</span>
          <span className="duo-period">{item.period}</span>
          <span className="duo-title">{item.title}</span>
          <span className="duo-summary">{item.summary}</span>
        </span>
      </button>
      <div className="duo-fold" id={panelId} aria-hidden={!open} inert={!open}><div className="duo-fold-inner"><div className="duo-details">
        <dl>
          <div className="duo-detail"><dt>Responsibilities</dt><dd>{item.responsibilities}</dd></div>
          <div className="duo-detail"><dt>Achievements</dt><dd>{item.achievements}</dd></div>
          <div className="duo-detail"><dt>Measurable outcomes</dt><dd>{item.outcomes}</dd></div>
          <div className="duo-detail"><dt>Supporting detail</dt><dd>{item.supporting}</dd></div>
        </dl>
      </div></div></div>
    </article>
  );
}
