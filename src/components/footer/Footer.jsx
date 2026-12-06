import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { useDnaCanvas } from '../../hooks/useDnaCanvas';

export function Footer() {
  const dnaCanvasRef = useDnaCanvas();

  return (
    <footer className="footer section-pad" id="contact" data-chapter="contact">
      <div className="footer-identity" aria-hidden="true">
        <canvas ref={dnaCanvasRef} className="dna-canvas" />
        <div className="dna-dimension dna-dimension-one">Healthcare</div>
        <div className="dna-dimension dna-dimension-two">Sales</div>
        <div className="dna-dimension dna-dimension-three">Leadership</div>
        <div className="dna-dimension dna-dimension-four">Business Growth</div>
      </div>
      <div className="footer-name" aria-label="Kashif Mirza"><span>KASHIF MIRZA</span></div>
      <div className="footer-inner">
        <div className="section-label"><span>07 / The next chapter</span><span>Open to meaningful conversations</span></div>
        <h2 data-reveal>Let’s make<br /><em>what’s next</em> count.</h2>
        <a className="footer-cta" href={`mailto:${profile.contactEmail}`}>Start a conversation <ArrowUpRight /></a>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>Leadership · Commercial · Transformation</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
