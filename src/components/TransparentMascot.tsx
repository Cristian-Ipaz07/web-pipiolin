import { useEffect, useRef, useState } from 'react';

type MascotClip = 'waving' | 'pointing' | 'magic' | 'greeting';

interface TransparentMascotProps {
  name: MascotClip;
  className?: string;
  fps?: number;
}

const FRAME_COUNT = 12;

export function TransparentMascot({ name, className = '', fps = 4 }: TransparentMascotProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { rootMargin: '250px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let active = true;
    const imgs: HTMLImageElement[] = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const num = String(i).padStart(3, '0');
      img.src = `/mascot_frames/${name}/f_${num}.webp`;
      imgs.push(img);
    }

    let frame = 0;
    let lastTime = 0;
    let rafId = 0;
    const interval = 1000 / fps;

    const render = (time: number) => {
      if (!active) return;
      if (time - lastTime >= interval) {
        const canvas = canvasRef.current;
        const img = imgs[frame];
        if (canvas && img && img.complete && img.naturalWidth > 0) {
          if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
          }
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
          }
          frame = (frame + 1) % FRAME_COUNT;
          lastTime = time;
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
    };
  }, [name, fps, inView]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none drop-shadow-[0_10px_20px_rgba(15,23,42,0.16)] ${className}`}
    />
  );
}
