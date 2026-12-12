import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { TransparentMascot } from './TransparentMascot';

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
  const desktopCanvasRef = useRef<HTMLCanvasElement>(null);
  const mobileCanvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);
  const [captionIdx, setCaptionIdx] = useState(0);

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
    const imgs: HTMLImageElement[] = [];
    let mounted = true;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = heroFrameUrl(i);
      img.onload = () => {
        if (!mounted) return;
        setLoaded((c) => c + 1);
        if (i === 1) {
          for (const canvas of [desktopCanvasRef.current, mobileCanvasRef.current]) {
            if (canvas) {
              const ctx = canvas.getContext('2d');
              if (ctx) ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            }
          }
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
      const img = imagesRef.current[idx];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        for (const canvas of [desktopCanvasRef.current, mobileCanvasRef.current]) {
          if (!canvas) continue;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }
        }
      });
    });
    return () => {
      unsubscribe();
      cancelAnimationFrame(rafId);
    };
  }, [smoothProgress]);

  return (
    <section ref={containerRef} className="relative md:h-[300vh] bg-[#FFFDF9]">
      {/* MOBILE LAYOUT: Clean edge-to-edge 16:9 video + mascot greeting below (zero blue bars, zero crop) */}
      <div className="md:hidden pt-16 pb-6 px-0 flex flex-col items-center bg-[#FFFDF9]">
        <div className="w-full aspect-video bg-slate-100 overflow-hidden shadow-sm">
          <canvas
            ref={mobileCanvasRef}
            width={1440}
            height={810}
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>

        <div className="w-full px-4 pt-5 flex flex-col items-center text-center gap-3">
          <TransparentMascot name="waving" className="w-28 h-28 object-contain -mt-2" />

          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[10px] font-mono font-bold text-rose-600">
              PASTO · NARIÑO · CAUCA · PUTUMAYO
            </span>
            <h1 className="font-display text-2xl font-black text-slate-950 mt-2 leading-tight">
              Hacemos reír a grandes y chicos
            </h1>
            <p className="text-xs text-slate-600 mt-1 max-w-xs mx-auto">
              Show de Payaso Pipiolín, títeres, magia profesional, burbujas y hora loca con sonido incluido.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2.5 w-full pt-1">
            <a
              href="#combos"
              className="btn-tactile flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-3 text-xs font-bold text-white shadow-md"
            >
              Ver Combos
              <ArrowDownRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-tactile flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-xs font-bold text-white shadow-md"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Reservar Show
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP LAYOUT: Fullscreen 16:9 sticky scroll-driven showcase */}
      <div className="hidden md:flex sticky top-0 h-screen w-full overflow-hidden flex-col justify-end bg-[#FFFDF9]">
        <canvas
          ref={desktopCanvasRef}
          width={1440}
          height={810}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FFFDF9] via-[#FFFDF9]/50 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto w-full px-4 pb-6 flex flex-col items-center gap-2">
          <div className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[11px] font-mono text-amber-300 tracking-wider shadow text-center">
            {loaded < TOTAL_FRAMES
              ? `CARGANDO SHOW (${Math.round((loaded / TOTAL_FRAMES) * 100)}%)`
              : SCROLL_CAPTIONS[captionIdx]}
          </div>

          <div className="flex items-center justify-center gap-2.5 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl p-2 shadow-2xl">
            <a
              href="#combos"
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-5 py-2.5 text-sm font-bold text-white shadow-md whitespace-nowrap"
            >
              Ver Combos
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-md whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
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
