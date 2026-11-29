import { profile } from '../../data/profile';
import { CareerJourney } from '../career/CareerJourney';
import { SectionLabel } from '../ui/SectionLabel';

export function StorySection() {
  return (
    <section className="intro section-pad" id="story">
      <SectionLabel number="01" title="The story" detail="Beyond the title" />
      <div className="intro-grid">
        <h2 data-reveal>Leadership is not a position.<br /><em>It is the difference you make.</em></h2>
        <div className="intro-text" data-reveal><p>{profile.bio}</p></div>
      </div>
      <div className="career-journey" id="career">
        <SectionLabel number="02" title="Career journey" detail="Experience in motion" />
        <CareerJourney />
      </div>
    </section>
  );
}
