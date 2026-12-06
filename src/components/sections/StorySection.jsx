import { CareerJourney } from '../career/CareerJourney';
import { SectionLabel } from '../ui/SectionLabel';

export function StorySection() {
  return (
    <section className="career-section section-pad" id="career" data-chapter="career">
      <SectionLabel number="01" title="Career progression" detail="From field sales to national leadership" />
      <div className="career-intro">
        <h2>Experience built<br /><em>step by step.</em></h2>
        <p>A career progression across pharmaceutical sales and business leadership.</p>
      </div>
      <CareerJourney />
    </section>
  );
}
