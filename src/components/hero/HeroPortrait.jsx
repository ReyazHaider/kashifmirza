import { usePortraitCanvas } from '../../hooks/usePortraitCanvas';

export function HeroPortrait() {
  const canvasRef = usePortraitCanvas();

  return (
    <div className="hero-image-wrap">
      <div className="portrait-shell">
        <img
          className="portrait-static-fallback"
          src={`${import.meta.env.BASE_URL}images/kashif-portrait-editorial.png`}
          alt="Portrait of Kashif Mirza"
          fetchPriority="high"
        />
        <canvas className="portrait-canvas" ref={canvasRef} aria-hidden="true" />
      </div>
      <span className="image-caption">Identity assembled from individual elements</span>
    </div>
  );
}
