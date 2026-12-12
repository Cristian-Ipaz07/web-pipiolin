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
    <section ref={containerRef} className="relative h-[175vh] bg-[#FFFDF9]">
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between items-center px-3 sm:px-6 pt-3 pb-4 bg-[#FFFDF9]">
        {/* Full-frame Christmas Video Canvas (never cropped, never covered by buttons) */}
        <div className="relative flex-1 w-full max-w-6xl min-h-0 flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={1440}
            height={810}
            className="max-h-full max-w-full w-auto h-auto aspect-video rounded-2xl sm:rounded-3xl shadow-[0_20px_55px_rgba(15,23,42,0.12)] border border-slate-200/80 object-contain pointer-events-none"
          />
        </div>

        {/* Action Dock cleanly BELOW the video so Pipiolin's face is 100% visible */}
        <div className="relative z-10 w-full max-w-3xl pt-3 flex flex-col items-center gap-2 shrink-0">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-mono font-bold text-amber-800">
              {loaded < TOTAL_FRAMES
                ? `CARGANDO (${Math.round((loaded / TOTAL_FRAMES) * 100)}%)`
                : SCROLL_CAPTIONS[captionIdx]}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="#combos"
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md"
            >
              Ver Combos y Precios
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Reservar por WhatsApp
            </button>
          </div>

          <div className="w-40 h-1 rounded-full bg-slate-200 overflow-hidden">
            <motion.div style={{ width: progressWidth }} className="h-full bg-rose-600 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
