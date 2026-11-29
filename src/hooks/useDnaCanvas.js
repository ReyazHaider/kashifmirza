import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useDnaCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = { value: reduceMotion ? 1 : 0 };
    let frame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const draw = (time) => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const visibleHeight = rect.height * progress.value;
      const top = rect.height - visibleHeight;
      const phase = reduceMotion ? 0 : time * 0.00045;
      const center = rect.width / 2;
      const amplitude = Math.min(88, rect.width * 0.14);
      const sage = '104, 117, 95';

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, top, rect.width, visibleHeight);
      ctx.clip();

      for (let pass = 0; pass < 2; pass += 1) {
        ctx.beginPath();
        ctx.strokeStyle = pass === 0 ? 'rgba(29, 29, 31, 0.72)' : `rgba(${sage}, 0.76)`;
        ctx.lineWidth = 1;

        for (let y = 0; y <= rect.height; y += 2) {
          const ratio = y / rect.height;
          const angle = ratio * Math.PI * 4.2 + phase + (pass ? Math.PI : 0);
          const x = center + Math.sin(angle) * amplitude;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.lineWidth = 0.65;
      for (let y = 38; y < rect.height - 24; y += 42) {
        const ratio = y / rect.height;
        const angle = ratio * Math.PI * 4.2 + phase;
        const x1 = center + Math.sin(angle) * amplitude;
        const x2 = center - Math.sin(angle) * amplitude;
        ctx.strokeStyle = 'rgba(29, 29, 31, 0.14)';
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        ctx.fillStyle = 'rgba(104, 117, 95, 0.82)';
        ctx.beginPath();
        ctx.arc(x1, y, 2.1, 0, Math.PI * 2);
        ctx.arc(x2, y, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    if (!reduceMotion) {
      const trigger = ScrollTrigger.create({
        trigger: canvas.closest('.footer'),
        start: 'top 80%',
        end: 'bottom 75%',
        scrub: 1,
        onUpdate: (self) => {
          progress.value = gsap.utils.clamp(0, 1, self.progress);
          draw(performance.now());
        },
      });

      const animate = (time) => {
        draw(time);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);

      window.addEventListener('resize', resize);
      return () => {
        trigger.kill();
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', resize);
      };
    }

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return canvasRef;
}
