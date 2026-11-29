import { SectionLabel } from '../ui/SectionLabel';

const perspectives = [
  ['01', 'Healthcare leadership', 'Building trust across increasingly connected stakeholder ecosystems.'],
  ['02', 'Commercial discipline', 'Turning market insight into focused decisions and sustainable growth.'],
  ['03', 'People and execution', 'Creating the clarity and accountability that allow teams to perform.'],
];

export function IndustrySection() {
  return (
    <section className="industry section-pad" id="industry">
      <SectionLabel number="06" title="Industry perspective" detail="Ideas from practice" />
      <div className="industry-heading" data-reveal>
        <h2>Experience worth<br /><em>sharing forward.</em></h2>
      </div>
      <div className="industry-list">
        {perspectives.map(([number, title, copy]) => (
          <article className="industry-row" key={number} data-reveal>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
