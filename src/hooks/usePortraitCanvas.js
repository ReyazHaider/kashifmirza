import { useEffect, useRef } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function usePortraitCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const shell = canvas?.closest('.portrait-shell');
    if (!canvas || !shell) return;

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return;

    const image = new Image();
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const particles = [];
    const pointer = { x: -1000, y: -1000, active: false };
    let frame = 0;
    let startTime = 0;
    let width = 0;
    let height = 0;
    let resizeObserver;
    let pointerLeftAt = 0;

    const resize = () => {
      const rect = shell.getBoundingClientRect();
      if (!rect.width || !rect.height || !image.naturalWidth) return;

      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement('canvas');
      offscreen.width = image.naturalWidth;
      offscreen.height = image.naturalHeight;
      const sampleContext = offscreen.getContext('2d', { willReadFrequently: true });
      if (!sampleContext) return;
      sampleContext.drawImage(image, 0, 0);
      const pixels = sampleContext.getImageData(0, 0, offscreen.width, offscreen.height).data;

      const step = width < 520 ? 10 : 8;
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawnWidth = image.naturalWidth * scale;
      const drawnHeight = image.naturalHeight * scale;
      const offsetX = (width - drawnWidth) / 2;
      const offsetY = (height - drawnHeight) / 2;
      particles.length = 0;

      for (let sy = 0; sy < image.naturalHeight; sy += step) {
        for (let sx = 0; sx < image.naturalWidth; sx += step) {
          const index = (sy * image.naturalWidth + sx) * 4;
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          if (pixels[index + 3] < 100) continue;

          const tx = offsetX + sx * scale;
          const ty = offsetY + sy * scale;
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.max(width, height) * (0.3 + Math.random() * 0.9);
          particles.push({
            tx,
            ty,
            x: width / 2 + Math.cos(angle) * distance,
            y: height / 2 + Math.sin(angle) * distance,
            delay: Math.random() * 0.48 + (ty / height) * 0.4,
            size: Math.max(2, step * scale * (1.04 + Math.random() * 0.08)),
            red,
            green,
            blue,
          });
        }
      }

      startTime = performance.now();
      pointer.active = false;
      pointerLeftAt = 0;
      cancelAnimationFrame(frame);
      if (motionQuery.matches) {
        particles.forEach((particle) => {
          particle.x = particle.tx;
          particle.y = particle.ty;
        });
        shell.classList.remove('is-ready', 'is-assembled');
      } else {
        shell.classList.add('is-ready');
        shell.classList.remove('is-assembled');
        frame = requestAnimationFrame(draw);
      }
    };

    function draw(time = performance.now()) {
      context.clearRect(0, 0, width, height);
      const elapsed = (time - startTime) / 1000;
      const radius = Math.min(width, height) * 0.22;

      context.save();
      context.globalCompositeOperation = 'source-over';
      particles.forEach((particle) => {
        const progress = motionQuery.matches ? 1 : clamp((elapsed - particle.delay) / 1.55, 0, 1);
        const eased = 1 - (1 - progress) ** 3;
        let x = particle.x + (particle.tx - particle.x) * eased;
        let y = particle.y + (particle.ty - particle.y) * eased;

        if (pointer.active && progress > 0.35) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < radius && distance > 0) {
            const force = (1 - distance / radius) * Math.min(width, height) * 0.22;
            x += (dx / distance) * force;
            y += (dy / distance) * force;
          }
        }

        particle.x += (x - particle.x) * 0.18;
        particle.y += (y - particle.y) * 0.18;

        context.globalAlpha = 0.35 + eased * 0.65;
        const sourceLuminance = particle.red * 0.2126 + particle.green * 0.7152 + particle.blue * 0.0722;
        const luminance = Math.round(clamp((sourceLuminance - 35) * 1.28 + 30, 0, 255));
        context.fillStyle = `rgb(${luminance}, ${luminance}, ${luminance})`;
        const half = particle.size / 2;
        context.fillRect(particle.x - half, particle.y - half, particle.size, particle.size);
      });

      context.globalAlpha = 1;
      context.restore();

      if (!motionQuery.matches) {
        const initialAssemblyComplete = elapsed > 2.6;
        const pointerAssemblyComplete = pointerLeftAt > 0 && time - pointerLeftAt > 450;
        if (!pointer.active && initialAssemblyComplete && (!pointerLeftAt || pointerAssemblyComplete)) {
          shell.classList.add('is-assembled');
          frame = 0;
          return;
        }
        frame = requestAnimationFrame(draw);
      }
    }

    const onPointerMove = (event) => {
      if (motionQuery.matches) return;
      const rect = shell.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      pointerLeftAt = 0;
      shell.classList.add('is-ready');
      shell.classList.remove('is-assembled');
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointerLeftAt = performance.now();
    };
    const onMotionChange = () => resize();
    const onImageError = () => shell.classList.remove('is-ready', 'is-assembled');

    image.onload = resize;
    image.onerror = onImageError;
    image.src = `${import.meta.env.BASE_URL}images/kashif-portrait-editorial.png`;
    shell.addEventListener('pointermove', onPointerMove);
    shell.addEventListener('pointerleave', onPointerLeave);
    motionQuery.addEventListener('change', onMotionChange);
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(shell);

    return () => {
      cancelAnimationFrame(frame);
      shell.classList.remove('is-ready', 'is-assembled');
      shell.removeEventListener('pointermove', onPointerMove);
      shell.removeEventListener('pointerleave', onPointerLeave);
      motionQuery.removeEventListener('change', onMotionChange);
      resizeObserver.disconnect();
      image.onload = null;
      image.onerror = null;
    };
  }, []);

  return canvasRef;
}
