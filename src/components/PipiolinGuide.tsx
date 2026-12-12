import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { X } from 'lucide-react';
import { TransparentMascot } from './TransparentMascot';

type MascotClip = 'waving' | 'pointing' | 'magic' | 'greeting';

interface MascotState {
  clip: MascotClip;
  text: string;
  badge: string;
}

const STATES: { threshold: number; state: MascotState }[] = [
  {
    threshold: 0.0,
    state: {
      clip: 'waving',
      badge: '¡HOLA!',
      text: '¡Bienvenido! Desliza para ver cómo armamos tu fiesta 🎉',
    },
  },
  {
    threshold: 0.28,
    state: {
      clip: 'magic',
      badge: 'EL SHOW',
      text: 'Títeres, ventriloquia y magia en vivo para todas las edades ✨',
    },
  },
  {
    threshold: 0.52,
    state: {
      clip: 'pointing',
      badge: 'PLANES',
      text: '¡Mira estos combos! El Combo #2 es el más pedido en Pasto ⭐',
    },
  },
  {
    threshold: 0.78,
    state: {
      clip: 'greeting',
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
      setCurrent((prev) => (prev.clip === next.clip ? prev : next));
    });
  }, [scrollYProgress]);

  if (hidden) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed bottom-4 left-4 z-40 hidden lg:flex items-end gap-2 pointer-events-auto"
    >
      {/* 100% Transparent Mascot (no white box) */}
      <div className="w-36 h-36 shrink-0 flex items-end justify-center">
        <TransparentMascot name={current.clip} className="w-full h-full object-contain" />
      </div>

      <div className="relative max-w-[225px] rounded-2xl rounded-bl-sm bg-white/95 border border-slate-200 px-3.5 py-2.5 shadow-xl backdrop-blur-md mb-4">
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
