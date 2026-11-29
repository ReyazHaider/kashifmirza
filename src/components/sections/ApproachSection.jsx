import { SectionLabel } from '../ui/SectionLabel';

export function ApproachSection() {
  return (
    <section className="approach section-pad" id="approach">
      <SectionLabel number="04" title="Leadership approach" detail="How I work" />
      <div className="approach-grid"><p className="eyebrow approach-kicker" data-reveal>Clarity before activity</p><p className="giant-quote" data-reveal>Good strategy creates <em>focus.</em><br />Great leadership creates <em>momentum.</em></p></div>
      <div className="principles" data-reveal><div><span>01</span><p>Listen closely</p></div><div><span>02</span><p>Think independently</p></div><div><span>03</span><p>Align deliberately</p></div><div><span>04</span><p>Execute consistently</p></div></div>
    </section>
  );
}
