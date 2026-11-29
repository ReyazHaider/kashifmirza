import { useRef } from 'react';
import { usePortraitCanvas } from '../../hooks/usePortraitCanvas';

export function HeroPortrait() {
  const shellRef = useRef(null);
  const canvasRef = usePortraitCanvas();

  return (
    <div className="hero-image-wrap">
      <div className="portrait-shell" ref={shellRef}>
        <img
          className="portrait-static-fallback"
          src={`${import.meta.env.BASE_URL}images/kashif-portrait.webp`}
          alt="Kashif Mirza"
        />
        <canvas className="portrait-canvas" ref={canvasRef} aria-label="Particle reconstruction of Kashif Mirza" />
      </div>
      <span className="image-caption">Identity assembled from individual elements</span>
    </div>
  );
}
