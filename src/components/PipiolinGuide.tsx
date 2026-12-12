import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { X } from 'lucide-react';

interface MascotState {
  src: string;
  text: string;
  badge: string;
}

const STATES: { threshold: number; state: MascotState }[] = [
  {
    threshold: 0.0,
    state: {
      src: '/mascot/waving.mp4',
      badge: '¡HOLA!',
      text: '¡Bienvenido! Desliza para ver cómo armamos tu fiesta 🎉',
    },
  },
  {
    threshold: 0.28,
    state: {
      src: '/mascot/magic.mp4',
      badge: 'EL SHOW',
      text: 'Títeres, ventriloquia y magia en vivo para todas las edades ✨',
    },
  },
  {
    threshold: 0.52,
    state: {
      src: '/mascot/pointing.mp4',
      badge: 'PLANES',
      text: '¡Mira estos combos! El Combo #2 es el más pedido en Pasto ⭐',
    },
  },
  {
    threshold: 0.78,
    state: {
      src: '/mascot/greeting.mp4',
      badge: 'RESERVA',
      text: '¿Te gustó? ¡Separa tu fecha hoy por WhatsApp! 📲',
    },
  },
];

export function PipiolinGuide() {
  const { scrollYProgress } = useScroll();
  const [current, setCurrent] = useState<MascotState>(STATES[0].state);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      let next = STATES[0].state;
      for (const item of STATES) {
        if (latest >= item.threshold) next = item.state;
      }
      setCurrent((prev) => (prev.src === next.src ? prev : next));
    });
  }, [scrollYProgress]);

  if (hidden) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed bottom-4 left-4 z-40 flex items-end gap-2.5 pointer-events-auto"
    >
      {/* Pure white background video blended seamlessly with mix-blend-multiply */}
      <div className="relative w-24 h-24 sm:w-36 sm:h-36 shrink-0 rounded-3xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-xl overflow-hidden flex items-center justify-center">
        <video
          key={current.src}
          src={current.src}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-contain mix-blend-multiply pointer-events-none"
        />
      </div>

      <div className="relative hidden sm:block max-w-[230px] rounded-2xl rounded-bl-sm bg-white/95 border border-slate-200 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
        <button
          onClick={() => setHidden(true)}
          aria-label="Ocultar asistente Pipiolín"
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-900 text-white hover:bg-rose-600 flex items-center justify-center btn-tactile"
        >
          <X className="w-3 h-3" />
        </button>
        <span className="inline-block text-[10px] font-mono font-bold text-rose-600 mb-0.5">
          {current.badge}
        </span>
        <p className="text-xs font-semibold leading-snug text-slate-800">{current.text}</p>
      </div>
    </motion.div>
  );
}
