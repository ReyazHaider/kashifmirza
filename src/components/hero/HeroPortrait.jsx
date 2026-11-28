import { useRef } from 'react';
import { gsap } from 'gsap';
import { usePortraitCanvas } from '../../hooks/usePortraitCanvas';

export function HeroPortrait() {
  const shellRef = useRef(null);
  const canvasRef = usePortraitCanvas();

  const move = (event) => {
    if (event.pointerType === 'touch') return;
    const rect = shellRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    gsap.to(shellRef.current, { '--reveal-x': `${x}%`, '--reveal-y': `${y}%`, duration: .42, ease: 'power3.out' });
  };

  const leave = () => gsap.to(shellRef.current, { '--reveal-x': '68%', '--reveal-y': '42%', duration: .75, ease: 'power3.out' });

  return (
    <div className="hero-image-wrap">
      <div className="portrait-shell" ref={shellRef} onPointerMove={move} onPointerLeave={leave}>
        <canvas className="portrait-canvas" ref={canvasRef} aria-label="Interactive portrait of Kashif Mirza" />
        <div className="portrait-cursor" aria-hidden="true" />
      </div>
      <span className="image-caption">Move across the portrait</span>
    </div>
  );
}
