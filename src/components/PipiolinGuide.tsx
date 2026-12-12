import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { X } from 'lucide-react';
import mascotImg from '../assets/pipiolin-mascot.png';

const SECTION_MESSAGES = [
  { threshold: 0.0, text: '¡Hola! Soy Pipiolín 👋 ¿Listo para armar la mejor fiesta?' },
  { threshold: 0.18, text: 'Desliza despacio y mira el show en vivo 🎬' },
  { threshold: 0.45, text: 'El Combo #2 es el favorito en Pasto ⭐' },
  { threshold: 0.72, text: '¡Niños, adultos y empresas se la gozan! 🎪' },
  { threshold: 0.88, text: 'Separa tu fecha hoy por WhatsApp 📲' },
];

export function PipiolinGuide() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 22 });
  const [message, setMessage] = useState(SECTION_MESSAGES[0].text);
  const [hidden, setHidden] = useState(false);

  // Subtle vertical float & tilt driven by scroll position
  const yOffset = useTransform(smoothProgress, [0, 0.5, 1], [0, -18, 0]);
  const rotateDeg = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [-2, 4, -3, 3, 0]);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      let current = SECTION_MESSAGES[0].text;
      for (const item of SECTION_MESSAGES) {
        if (latest >= item.threshold) current = item.text;
      }
      setMessage(current);
    });
  }, [scrollYProgress]);

  if (hidden) return null;

  return (
    <motion.div
      style={{ y: yOffset }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-4 left-4 z-40 hidden md:flex items-end gap-2.5 pointer-events-auto"
    >
      <motion.div
        style={{ rotate: rotateDeg }}
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
        className="relative w-24 h-28 shrink-0 drop-shadow-[0_12px_24px_rgba(244,63,94,0.28)]"
      >
        <img
          src={mascotImg}
          alt="Payaso Pipiolín animado"
          className="w-full h-full object-contain select-none"
          draggable={false}
        />
      </motion.div>

      <div className="relative max-w-[220px] rounded-2xl rounded-bl-sm bg-[#0B101B]/95 border border-white/15 px-3.5 py-2.5 shadow-2xl backdrop-blur-md">
        <button
          onClick={() => setHidden(true)}
          aria-label="Ocultar asistente Pipiolín"
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-800 border border-white/15 text-slate-300 hover:text-white flex items-center justify-center btn-tactile"
        >
          <X className="w-3 h-3" />
        </button>
        <p className="text-xs font-medium leading-snug text-slate-100">{message}</p>
      </div>
    </motion.div>
  );
}
