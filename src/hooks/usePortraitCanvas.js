import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function usePortraitCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    const image = new Image();
    let frame = 0;
    let particles = [];
    let revealProgress = { value: 0 };
    let settled = false;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height || !image.naturalWidth) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement('canvas');
      offscreen.width = image.naturalWidth;
      offscreen.height = image.naturalHeight;
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      offCtx.drawImage(image, 0, 0);
      const pixels = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data;

      const isMobile = rect.width < 520;
      const step = isMobile ? 12 : 10;
      const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
      const drawnWidth = image.naturalWidth * scale;
      const drawnHeight = image.naturalHeight * scale;
      const offsetX = (rect.width - drawnWidth) / 2;
      const offsetY = (rect.height - drawnHeight) / 2;

      particles = [];
      for (let sy = 0; sy < image.naturalHeight; sy += step) {
        for (let sx = 0; sx < image.naturalWidth; sx += step) {
          const index = (sy * image.naturalWidth + sx) * 4;
          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const a = pixels[index + 3];

          if (a < 100) continue;

          const brightness = (r + g + b) / 765;
          const probability = isMobile ? 0.24 : 0.36;
          if (Math.random() > probability) continue;

          const targetX = offsetX + sx * scale;
          const targetY = offsetY + sy * scale;
          const angle = Math.random() * Math.PI * 2;
          const distance = rect.width * (0.18 + Math.random() * 0.72);

          particles.push({
            tx: targetX,
            ty: targetY,
            x: rect.width / 2 + Math.cos(angle) * distance,
            y: rect.height * (0.22 + Math.random() * 0.58),
            vx: 0,
            vy: 0,
            delay: 0.18 + Math.random() * 1.15,
            size: isMobile ? 1.05 + Math.random() * 1.25 : 0.9 + Math.random() * 1.35,
            alpha: 0.24 + brightness * 0.62,
            red: r,
            green: g,
            blue: b,
          });
        }
      }

      particles.sort((a, b) => a.ty - b.ty);

      if (reduceMotion) {
        particles.forEach((particle) => {
          particle.x = particle.tx;
          particle.y = particle.ty;
        });
        settled = true;
        draw();
        return;
      }

      gsap.timeline({ delay: 0.12 })
        .to(revealProgress, {
          value: 1,
          duration: 2.15,
          ease: 'power2.out',
          onUpdate: () => { settled = false; },
        })
        .call(() => { settled = true; });

      particles.forEach((particle) => {
        gsap.to(particle, {
          x: particle.tx,
          y: particle.ty,
          duration: 1.65,
          delay: particle.delay,
          ease: 'power3.out',
        });
      });

      cancelAnimationFrame(frame);
      draw();
    };

    const draw = (time = 0) => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      ctx.save();
      ctx.globalCompositeOperation = 'multiply';

      if (!reduceMotion && !settled) {
        ctx.strokeStyle = 'rgba(29, 29, 31, 0.09)';
        ctx.lineWidth = 0.55;

        const stride = rect.width < 520 ? 34 : 48;
        ctx.beginPath();
        for (let i = 0; i < particles.length; i += stride) {
          const particle = particles[i];
          const neighbours = particles.slice(i + 1, i + 4);
          neighbours.forEach((neighbour) => {
            const dx = particle.x - neighbour.x;
            const dy = particle.y - neighbour.y;
            if (dx * dx + dy * dy < 1900) {
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(neighbour.x, neighbour.y);
            }
          });
        }
        ctx.stroke();
      }

      particles.forEach((particle) => {
        const drift = settled && !reduceMotion ? Math.sin(time * 0.00045 + particle.ty * 0.025) * 0.28 : 0;
        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = `rgb(${particle.red}, ${particle.green}, ${particle.blue})`;
        ctx.beginPath();
        ctx.arc(particle.x + drift, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      cancelAnimationFrame(frame);
      gsap.killTweensOf(particles);
      gsap.killTweensOf(revealProgress);
      revealProgress.value = reduceMotion ? 1 : 0;
      buildParticles();
    };

    image.onload = () => {
      buildParticles();
    };
    image.src = `${import.meta.env.BASE_URL}images/kashif-portrait.webp`;

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      gsap.killTweensOf(particles);
      gsap.killTweensOf(revealProgress);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return canvasRef;
}
