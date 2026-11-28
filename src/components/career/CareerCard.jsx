import { useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight } from 'lucide-react';

export function CareerCard({ item, index }) {
  const [open, setOpen] = useState(false);

  const toggle = (event) => {
    event.currentTarget.blur();
    const next = !open;
    setOpen(next);
    const card = event.currentTarget.closest('.duo-card');
    if (next) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(card.querySelector('.duo-toggle'), { rotateX: -4, y: -4, duration: .5 })
        .fromTo(card.querySelector('.duo-details'), { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: .55 }, '-=.12')
        .from(card.querySelectorAll('.duo-detail'), { y: 10, opacity: 0, stagger: .06, duration: .38 }, '-=.35');
    } else {
      gsap.to(card.querySelector('.duo-toggle'), { rotateX: 0, y: 0, duration: .48, ease: 'power3.inOut' });
    }
  };

  const closeOnEscape = (event) => {
    if (event.key === 'Escape') setOpen(false);
  };

  return (
    <article className={`duo-card ${open ? 'is-open' : ''}`}>
      <button className="duo-toggle" type="button" aria-expanded={open} onClick={toggle} onKeyDown={closeOnEscape}>
        <span className="duo-head"><span className="duo-number">0{index + 1}</span><span className="duo-icon" aria-hidden="true"><ArrowUpRight size={14} /></span></span>
        <span className="duo-main">
          <span className="duo-company">{item.company}</span>
          <span className="duo-period">{item.period}</span>
          <span className="duo-title">{item.title}</span>
          <span className="duo-summary">{item.summary}</span>
        </span>
      </button>
      <div className="duo-fold"><div className="duo-fold-inner"><div className="duo-details">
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
