import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';

const TOTAL_FRAMES = 32;

const SCROLL_CAPTIONS = [
  '🎄 ESPECIAL DICIEMBRE · PASTO, NARIÑO, CAUCA Y PUTUMAYO',
  '🎭 TÍTERES, MAGIA CERTIFICADA, BURBUJAS Y HORA LOCA',
  '👇 ELIGE TU COMBO Y RESERVA TU FECHA',
];

function desktopFrameUrl(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index))).padStart(3, '0');
  return `/sequence/hero_${num}.webp`;
}

function mobileFrameUrl(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index))).padStart(3, '0');
  return `/sequence_mobile/hero_${num}.webp`;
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
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(orientation: portrait)');
    const update = () => setIsPortrait(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.6,
  });

  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let mounted = true;
    setLoaded(0);

    // Load frame 1 immediately for instant First Paint, then batch remaining frames
    const first = new Image();
    first.src = isPortrait ? mobileFrameUrl(1) : desktopFrameUrl(1);
    first.onload = () => {
      if (!mounted) return;
      setLoaded((c) => c + 1);
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) ctx.drawImage(first, 0, 0, canvasRef.current.width, canvasRef.current.height);
      }
      for (let i = 2; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = isPortrait ? mobileFrameUrl(i) : desktopFrameUrl(i);
        img.onload = () => {
          if (!mounted) return;
          setLoaded((c) => c + 1);
        };
        imgs[i - 1] = img;
      }
    };
    imgs[0] = first;
    imagesRef.current = imgs;

    return () => {
      mounted = false;
    };
  }, [isPortrait]);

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
    <section ref={containerRef} className="relative h-[280vh] md:h-[300vh] bg-[#FFFDF9]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-end bg-[#FFFDF9]">
        {/* Adaptive Fullscreen Canvas: 9:16 vertical on mobile, 16:9 horizontal on desktop */}
        <canvas
          ref={canvasRef}
          width={isPortrait ? 540 : 1080}
          height={isPortrait ? 960 : 608}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Smooth bottom fade into #FFFDF9 */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FFFDF9] via-[#FFFDF9]/50 to-transparent pointer-events-none" />

        {/* Clean Action Dock over the bottom snow space */}
        <div className="relative z-10 max-w-4xl mx-auto w-full px-3 sm:px-4 pb-5 sm:pb-6 flex flex-col items-center gap-2">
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
