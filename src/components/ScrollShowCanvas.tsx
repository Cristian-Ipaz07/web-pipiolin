import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Volume2, PartyPopper } from 'lucide-react';

const TOTAL_FRAMES = 122;

const BEATS = [
  {
    step: '01 / APERTURA & CONEXIÓN',
    title: 'Show de Payaso, Títeres y Ventriloquia',
    desc: 'Rompemos el hielo desde el minuto uno con humor blanco, dinámicas de integración y títeres que atrapan tanto a niños como a adultos.',
    icon: Sparkles,
  },
  {
    step: '02 / CLÍMAX EN ESCENA',
    title: 'Magia Profesional, Burbujas y Humo',
    desc: 'Efectos visuales reales en tu fiesta: lluvia de burbujas, cámara de humo y trucos de magia en vivo para momentos inolvidables.',
    icon: PartyPopper,
  },
  {
    step: '03 / PRODUCCIÓN COMPLETA',
    title: 'Sonido Propio, Luces y Mini Hora Loca',
    desc: 'Llevamos consola, micrófonos, música y globoflexia hasta tu casa, salón o evento empresarial en Pasto y todo Nariño.',
    icon: Volume2,
  },
];

function frameUrl(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index))).padStart(3, '0');
  return `/sequence/frame_${num}.webp`;
}

export function ScrollShowCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [activeBeat, setActiveBeat] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);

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
      img.src = frameUrl(i);
      img.onload = () => {
        if (!mounted) return;
        setLoadedCount((c) => c + 1);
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

    const drawFrame = (progress: number) => {
      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1))));
      const beatIdx = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
      setActiveBeat(beatIdx);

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
    };

    const unsubscribe = scrollYProgress.on('change', drawFrame);
    return () => {
      unsubscribe();
      cancelAnimationFrame(rafId);
    };
  }, [scrollYProgress]);

  return (
    <section id="show-en-vivo" ref={containerRef} className="relative h-[240vh] bg-[#05070D]">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden border-y border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(244,63,94,0.14),transparent_55%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-amber-400">
              <span>EN VIVO DESDE PASTO</span>
              <span className="text-slate-500">·</span>
              <span>DESLIZA PARA VER EL SHOW</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              Así se vive un evento con{' '}
              <span className="text-crimson-500">Pipiolín</span>
            </h2>

            <div className="space-y-3">
              {BEATS.map((beat, idx) => {
                const Icon = beat.icon;
                const isActive = activeBeat === idx;
                return (
                  <div
                    key={beat.step}
                    className={`rounded-2xl p-4 border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#0B101B] border-crimson-500/60 shadow-[0_0_30px_rgba(244,63,94,0.12)]'
                        : 'bg-[#0B101B]/40 border-white/5 opacity-55'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[11px] font-mono tracking-wider text-amber-400 mb-1">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{beat.step}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{beat.title}</h3>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-sm text-slate-300 mt-1.5 leading-relaxed"
                      >
                        {beat.desc}
                      </motion.p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Scroll Scrub Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>RECORRIDO DEL SHOW</span>
                <span>{loadedCount < TOTAL_FRAMES ? `Cargando ${Math.round((loadedCount / TOTAL_FRAMES) * 100)}%` : '60 FPS ACTIVO'}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-full bg-gradient-to-r from-crimson-500 to-amber-400 rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Right Vertical Stage Canvas (9:16 real show clip) */}
          <div className="lg:col-span-6 flex justify-center z-10">
            <div className="relative w-[260px] sm:w-[310px] aspect-[464/832] rounded-[28px] overflow-hidden border border-white/15 bg-[#0B101B] shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
              <canvas
                ref={canvasRef}
                width={464}
                height={832}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none">
                <span className="inline-block px-2.5 py-1 rounded-md bg-black/70 border border-white/15 text-[11px] font-mono text-slate-200">
                  @pipioliin · Show Real
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
