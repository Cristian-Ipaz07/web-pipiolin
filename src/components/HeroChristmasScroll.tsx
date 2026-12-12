import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import config from '../data/pipiolin_config.json';

const TOTAL_FRAMES = 96;

function heroFrameUrl(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index))).padStart(3, '0');
  return `/sequence/hero_${num}.webp`;
}

export function HeroChristmasScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    let mounted = true;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = heroFrameUrl(i);
      img.onload = () => {
        if (!mounted) return;
        setLoaded((c) => c + 1);
        if (i === 1 && canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) ctx.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height);
        }
      };
      imgs.push(img);
    }
    imagesRef.current = imgs;

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const unsubscribe = scrollYProgress.on('change', (progress) => {
      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1))));
      const canvas = canvasRef.current;
      const img = imagesRef.current[idx];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      });
    });
    return () => {
      unsubscribe();
      cancelAnimationFrame(rafId);
    };
  }, [scrollYProgress]);

  const heroWa = `https://wa.me/${config.contact.whatsappPrimary}?text=${encodeURIComponent(
    'Hola Pipiolín! Vi tu página web y quiero cotizar un show infantil para mi evento.'
  )}`;

  return (
    <section ref={containerRef} className="relative h-[185vh] bg-[#0B101B]">
      <div className="sticky top-0 h-[calc(100vh-4rem)] w-full overflow-hidden flex flex-col justify-end">
        {/* Full-color crisp Christmas video canvas controlled by scroll */}
        <canvas
          ref={canvasRef}
          width={1440}
          height={810}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Subtle bottom-only gradient so the bottom dock reads cleanly without washing out the faces/logo */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />

        {/* Clean Bottom Action Dock — No giant AI headline covering the official artwork */}
        <div className="relative z-10 max-w-4xl mx-auto w-full px-4 pb-6 sm:pb-8 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2.5 bg-white/95 backdrop-blur-md border border-white/60 rounded-2xl p-2 shadow-2xl">
            <a
              href="#combos"
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md"
            >
              Ver Combos y Precios
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href={heroWa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Reservar por WhatsApp
            </a>
          </div>

          <div className="w-48 space-y-1 text-center">
            <div className="h-1 w-full rounded-full bg-white/30 overflow-hidden">
              <motion.div style={{ width: progressWidth }} className="h-full bg-amber-400 rounded-full" />
            </div>
            <p className="text-[10px] font-mono text-white/90 tracking-wider drop-shadow">
              {loaded < TOTAL_FRAMES
                ? `CARGANDO SHOW (${Math.round((loaded / TOTAL_FRAMES) * 100)}%)`
                : 'DESLIZA PARA VER EL SHOW'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
