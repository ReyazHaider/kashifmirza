import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';

export function Footer() {
  return (
    <footer className="footer section-pad">
      <div className="footer-name" aria-label="Kashif Mirza"><span>KASHIF MIRZA</span></div>
      <div className="footer-inner">
        <div className="section-label"><span>04 / The next chapter</span><span>Open to meaningful conversations</span></div>
        <h2 data-reveal>Let’s make<br /><em>what’s next</em> count.</h2>
        <a className="footer-cta" href={`mailto:${profile.contactEmail}`}>Start a conversation <ArrowUpRight /></a>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>Leadership · Commercial · Transformation</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
