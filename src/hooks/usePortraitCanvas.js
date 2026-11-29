import { useEffect, useRef } from 'react';

export function usePortraitCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    const image = new Image();
    image.src = `${import.meta.env.BASE_URL}images/kashif-portrait.webp`;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let frame = 0;
    let pointerX = 0.68;
    let pointerY = 0.42;
    let velocity = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time = 0) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height || !image.complete) return;
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.save();
      ctx.globalAlpha = 0.34;
      ctx.filter = 'grayscale(.58) contrast(.82) brightness(.82)';
      const strips = isTouch ? 10 : 24;
      const stripHeight = rect.height / strips;
      const scale = rect.height / image.naturalHeight;
      const displayWidth = image.naturalWidth * scale;
      const cropX = (rect.width - displayWidth) / 2;

      for (let i = 0; i < strips; i++) {
        const normalizedY = i / strips;
        const sy = normalizedY * image.naturalHeight;
        const sh = image.naturalHeight / strips + 2;
        const local = Math.abs(normalizedY - pointerY) < .32 ? 1 - Math.abs(normalizedY - pointerY) / .32 : 0;
        const wave = reduceMotion ? 0 : Math.sin(time * .0015 + i * .62) * (1.8 + velocity * 7);
        const tear = reduceMotion ? 0 : Math.sin(i * 2.17 + time * .0018) * (1.2 + local * 5);
        const push = (pointerX - .5) * local * 10;
        ctx.drawImage(image, 0, sy, image.naturalWidth, sh, cropX + wave + tear + push - 4, i * stripHeight - 1, displayWidth + 8, stripHeight + 2);
      }
      ctx.restore();

      velocity *= .88;
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    const onPointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      const nextX = (event.clientX - rect.left) / rect.width;
      const nextY = (event.clientY - rect.top) / rect.height;
      velocity = Math.min(1, velocity + Math.abs(nextX - pointerX) + Math.abs(nextY - pointerY));
      pointerX = nextX;
      pointerY = nextY;
    };
    const onLeave = () => { pointerX = .68; pointerY = .42; velocity *= .35; };

    resize();
    image.onload = () => { resize(); draw(); };
    if (image.complete) { resize(); draw(); }
    canvas.parentElement?.addEventListener('pointermove', onPointer);
    canvas.parentElement?.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      canvas.parentElement?.removeEventListener('pointermove', onPointer);
      canvas.parentElement?.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return canvasRef;
}
