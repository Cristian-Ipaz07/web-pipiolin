import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';

const TOTAL_FRAMES = 96;

const SCROLL_CAPTIONS = [
  '🎄 ESPECIAL DICIEMBRE · SHOW EN PASTO Y NARIÑO',
  '🎭 TÍTERES, MAGIA, BURBUJAS Y HORA LOCA',
  '👇 ELIGE TU COMBO Y RESERVA TU FECHA',
];

function heroFrameUrl(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index))).padStart(3, '0');
  return `/sequence/hero_${num}.webp`;
}

interface HeroChristmasScrollProps {
  onOpenQuote: (combo?: string) => void;
}

export function HeroChristmasScroll({ onOpenQuote }: HeroChristmasScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);
  const [captionIdx, setCaptionIdx] = useState(0);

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
      setCaptionIdx(progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2);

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

  return (
    <section ref={containerRef} className="relative h-[180vh] bg-[#FFFDF9]">
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden flex flex-col justify-end bg-[#FFFDF9]">
        {/* Full-color crisp Christmas video canvas controlled by scroll */}
        <canvas
          ref={canvasRef}
          width={1440}
          height={810}
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
        />

        {/* Seamless smooth fade into #FFFDF9 at the very bottom (eliminates hard seam line) */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FFFDF9] via-[#FFFDF9]/55 to-transparent pointer-events-none" />

        {/* Clean Bottom Action Dock with Dynamic Scroll Caption */}
        <div className="relative z-10 max-w-4xl mx-auto w-full px-4 pb-5 sm:pb-7 flex flex-col items-center gap-2.5">
          <div className="px-3.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[11px] font-mono text-amber-300 tracking-wider shadow">
            {loaded < TOTAL_FRAMES
              ? `CARGANDO SHOW (${Math.round((loaded / TOTAL_FRAMES) * 100)}%)`
              : SCROLL_CAPTIONS[captionIdx]}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl p-2 shadow-2xl">
            <a
              href="#combos"
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md"
            >
              Ver Combos y Precios
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Reservar por WhatsApp
            </button>
          </div>

          <div className="w-44 h-1 rounded-full bg-slate-300/70 overflow-hidden">
            <motion.div style={{ width: progressWidth }} className="h-full bg-rose-600 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
