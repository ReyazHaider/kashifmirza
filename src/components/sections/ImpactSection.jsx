import { capabilityList } from '../../data/achievements';
import { SectionLabel } from '../ui/SectionLabel';
import { ArrowUpRight } from 'lucide-react';

export function ImpactSection() {
  return (
    <section className="impact section-pad" id="impact">
      <SectionLabel number="03" title="Business impact" detail="What moves forward" />
      <div className="impact-heading" data-reveal><h2>From bold thinking<br />to <em>measured progress.</em></h2><p>Progress comes from making the right choices, aligning the right people and staying close to execution.</p></div>
      <div className="impact-list">
        {capabilityList.map(([number,title,text]) => <article className="impact-row" key={number} data-reveal><span>{number}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight /></article>)}
      </div>
    </section>
  );
}
