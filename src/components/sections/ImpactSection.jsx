import { impactDomains, impactSnapshot } from '../../data/impact';
import { SectionLabel } from '../ui/SectionLabel';

export function ImpactSection() {
  return (
    <section className="impact-section section-pad" id="impact" data-chapter="impact">
      <SectionLabel number="03" title="Experience & impact" detail="Scope built over time" />
      <div className="impact-overview">
        <div className="impact-years">
          <span className="impact-years__value">{impactSnapshot.experience}</span>
          <span className="impact-years__label">{impactSnapshot.experienceLabel}</span>
        </div>
        <div className="impact-trajectory">
          <p className="eyebrow">Career progression</p>
          <h2>From the field<br />to <em>national leadership.</em></h2>
          <div className="trajectory-rail" aria-label={impactSnapshot.progression.join(' to ')}>
            <svg className="trajectory-rail__svg" viewBox="0 0 720 70" preserveAspectRatio="none" aria-hidden="true">
              <path className="trajectory-rail__path" d="M20 35H700" />
            </svg>
            {impactSnapshot.progression.map((role, index) => (
              <div className="trajectory-stop" key={role}>
                <span className="trajectory-stop__dot">0{index + 1}</span>
                <span className="trajectory-stop__label">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="impact-domain-block">
        <div className="impact-domain-block__intro">
          <p className="eyebrow">Commercial impact spans</p>
          <h3>Business growth is<br /><em>more than one number.</em></h3>
        </div>
        <div className="impact-domains" aria-label="Commercial impact areas">
          {impactDomains.map((domain, index) => (
            <div className="impact-domain" key={domain.id}>
              <span className="impact-domain__index">0{index + 1}</span>
              <div className="impact-domain__glyph" aria-hidden="true"><i /></div>
              <h4>{domain.label}</h4>
              <p>{domain.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
