import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle, Sparkles } from 'lucide-react';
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
    <section ref={containerRef} className="relative h-[185vh] bg-[#FFFDF9]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Fullscreen Scroll-Driven Christmas Animation Canvas */}
        <canvas
          ref={canvasRef}
          width={1440}
          height={810}
          className="absolute inset-0 w-full h-full object-cover opacity-35 saturate-110 pointer-events-none"
        />

        {/* Soft Luminous Veil for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/75 via-[#FFFDF9]/55 to-[#FFFDF9]/95 pointer-events-none" />

        {/* Foreground Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-rose-200 text-rose-600 text-xs font-mono shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>PASTO & NARIÑO · ESPECIAL DICIEMBRE & EVENTOS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 leading-[1.03]"
          >
            Hacemos reír a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-amber-500 to-sky-600">
              grandes y chicos
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="text-slate-700 text-base sm:text-xl max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Show de Payaso Pipiolín, títeres, ventriloquia, magia profesional, mini hora loca y lluvia de burbujas con sonido incluido.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <a
              href="#combos"
              className="btn-tactile inline-flex items-center gap-2 rounded-2xl bg-rose-600 hover:bg-rose-700 px-7 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-rose-600/25"
            >
              Ver Combos y Precios
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href={heroWa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 px-6 py-4 text-sm sm:text-base font-bold text-slate-900 shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              Cotizar por WhatsApp
            </a>
          </motion.div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-4">
            <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/80 p-3 shadow-sm min-w-0">
              <p className="font-display text-xl sm:text-2xl font-black text-slate-950 truncate">5.5K+</p>
              <p className="text-[10px] sm:text-[11px] font-mono text-slate-500 truncate">SEGUIDORES TIKTOK</p>
            </div>
            <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/80 p-3 shadow-sm min-w-0">
              <p className="font-display text-xl sm:text-2xl font-black text-amber-600 truncate">88.9K</p>
              <p className="text-[10px] sm:text-[11px] font-mono text-slate-500 truncate">ME GUSTA</p>
            </div>
            <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/80 p-3 shadow-sm min-w-0">
              <p className="font-display text-xl sm:text-2xl font-black text-sky-600 truncate">369</p>
              <p className="text-[10px] sm:text-[11px] font-mono text-slate-500 truncate">VIDEOS REALES</p>
            </div>
          </div>

          {/* Subtle Scroll Progress */}
          <div className="max-w-xs mx-auto pt-2 space-y-1">
            <div className="h-1 w-full rounded-full bg-slate-200 overflow-hidden">
              <motion.div style={{ width: progressWidth }} className="h-full bg-rose-600 rounded-full" />
            </div>
            <p className="text-[10px] font-mono text-slate-500">
              {loaded < TOTAL_FRAMES ? `Cargando animación (${Math.round((loaded / TOTAL_FRAMES) * 100)}%)` : 'DESLIZA PARA RECORRER EL SHOW'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
