import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';

const TOTAL_FRAMES = 96;

const SCROLL_CAPTIONS = [
  '🎄 ESPECIAL DICIEMBRE · PASTO, NARIÑO, CAUCA Y PUTUMAYO',
  '🎭 TÍTERES, MAGIA CERTIFICADA, BURBUJAS Y HORA LOCA',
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

  // Spring-damped progress prevents fast-forward jitter when scrolling quickly
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.6,
  });

  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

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
    const unsubscribe = smoothProgress.on('change', (progress) => {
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
  }, [smoothProgress]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#FFFDF9]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between md:justify-end bg-gradient-to-b from-[#0A4DA2] via-[#1D68C4] to-[#FFFDF9] md:bg-none md:bg-[#FFFDF9]">
        {/* Mobile: spacer for transparent navbar */}
        <div className="h-16 shrink-0 md:hidden" />

        {/* Mobile: full-width uncropped 16:9 canvas | Desktop: fullscreen object-cover */}
        <div className="relative flex-1 md:flex-none md:static w-full flex items-center justify-center min-h-0 px-1 md:px-0">
          <canvas
            ref={canvasRef}
            width={1440}
            height={810}
            className="w-full h-auto max-h-full aspect-video rounded-2xl md:rounded-none shadow-2xl md:shadow-none object-contain md:object-cover md:object-center md:absolute md:inset-0 md:w-full md:h-full pointer-events-none"
          />
        </div>

        {/* Smooth bottom fade into #FFFDF9 on desktop */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FFFDF9] via-[#FFFDF9]/50 to-transparent pointer-events-none" />

        {/* Compact Action Dock */}
        <div className="relative z-10 max-w-4xl mx-auto w-full px-3 sm:px-4 pb-5 sm:pb-6 pt-2 flex flex-col items-center gap-2 shrink-0">
          <div className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] sm:text-[11px] font-mono text-amber-300 tracking-wider shadow text-center">
            {loaded < TOTAL_FRAMES
              ? `CARGANDO SHOW (${Math.round((loaded / TOTAL_FRAMES) * 100)}%)`
              : SCROLL_CAPTIONS[captionIdx]}
          </div>

          <div className="flex items-center justify-center gap-2 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl p-1.5 sm:p-2 shadow-2xl">
            <a
              href="#combos"
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md whitespace-nowrap"
            >
              Ver Combos
              <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Reservar Show
            </button>
          </div>

          <div className="w-36 h-1 rounded-full bg-slate-300/70 overflow-hidden">
            <motion.div style={{ width: progressWidth }} className="h-full bg-rose-600 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
