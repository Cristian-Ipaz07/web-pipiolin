import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { PartyPopper, Sparkles, Volume2 } from 'lucide-react';
import { TransparentMascot } from './TransparentMascot';

const HIGHLIGHTS = [
  {
    step: '01 · APERTURA',
    headline: 'Risas desde el primer minuto',
    title: 'Títeres y Ventriloquia',
    desc: 'Humor blanco y dinámicas de integración que atrapan a niños, jóvenes y adultos desde el saludo inicial.',
    icon: Sparkles,
    color: 'bg-rose-50 text-rose-600 border-rose-200',
  },
  {
    step: '02 · CLÍMAX',
    headline: 'Magia, burbujas y efecto visual',
    title: 'Magia, Burbujas y Humo',
    desc: 'Trucos de magia profesional, lluvia de burbujas y cámara de humo para momentos inolvidables en tu fiesta.',
    icon: PartyPopper,
    color: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    step: '03 · PRODUCCIÓN',
    headline: 'Producción completa a domicilio',
    title: 'Sonido, Luces y Hora Loca',
    desc: 'Llevamos equipo de sonido, micrófonos, música, globoflexia y mini hora loca a cualquier punto de Pasto y Nariño.',
    icon: Volume2,
    color: 'bg-sky-50 text-sky-600 border-sky-200',
  },
];

export function ShowHighlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      if (v < 0.35) setActiveIdx(0);
      else if (v < 0.7) setActiveIdx(1);
      else setActiveIdx(2);
    });
  }, [scrollYProgress]);

  const current = HIGHLIGHTS[activeIdx];

  return (
    <section id="show-en-vivo" ref={sectionRef} className="py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Transparent Animated Mascot with Dynamic Act Badge */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <TransparentMascot name="magic" className="w-64 h-64 sm:w-80 sm:h-80 object-contain" />
          <div className="mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-bold shadow-sm">
            <span>{current.step}</span>
          </div>
        </div>

        {/* Right: Scroll-Reactive Title + Interactive Cards */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-rose-600 font-bold">
              Experiencia en Vivo · Pasto & Nariño
            </span>
            <motion.h2
              key={current.headline}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="font-display text-3xl sm:text-5xl font-black text-slate-950 mt-1 leading-tight"
            >
              {current.headline}
            </motion.h2>
          </div>

          <div className="space-y-3.5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 flex items-start gap-4 btn-tactile ${
                    isActive
                      ? 'bg-white border-rose-400 ring-2 ring-rose-500/15 shadow-lg'
                      : 'bg-white/70 border-slate-200/80 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-400">{item.step}</span>
                    <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
