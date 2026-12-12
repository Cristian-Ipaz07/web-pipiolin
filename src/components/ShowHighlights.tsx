import { motion } from 'framer-motion';
import { PartyPopper, Sparkles, Volume2 } from 'lucide-react';

const HIGHLIGHTS = [
  {
    step: '01 · APERTURA',
    title: 'Títeres y Ventriloquia',
    desc: 'Humor blanco y dinámicas de integración que atrapan a niños, jóvenes y adultos desde el primer minuto.',
    icon: Sparkles,
    color: 'bg-rose-50 text-rose-600 border-rose-200',
  },
  {
    step: '02 · CLÍMAX',
    title: 'Magia, Burbujas y Humo',
    desc: 'Trucos de magia profesional, lluvia de burbujas y cámara de humo para momentos inolvidables en tu fiesta.',
    icon: PartyPopper,
    color: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    step: '03 · PRODUCCIÓN',
    title: 'Sonido, Luces y Hora Loca',
    desc: 'Llevamos equipo de sonido, micrófonos, música, globoflexia y mini hora loca a cualquier punto de Pasto y Nariño.',
    icon: Volume2,
    color: 'bg-sky-50 text-sky-600 border-sky-200',
  },
];

export function ShowHighlights() {
  return (
    <section id="show-en-vivo" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Animated Mascot with Magic Wand & Puppet blended cleanly on white */}
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-white border border-slate-200/80 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)]"
        >
          <video
            src="/mascot/magic.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full max-w-[340px] aspect-square object-contain mix-blend-multiply pointer-events-none"
          />
          <span className="mt-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-mono font-bold">
            SHOW EN VIVO · MAGIA Y TÍTERES
          </span>
        </motion.div>

        {/* Right: 3 Clean Cards */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-rose-600 font-bold">
              ¿Qué incluye la experiencia?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-950 mt-1">
              Un show completo, puntual y lleno de energía
            </h2>
          </div>

          <div className="space-y-3.5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-400">{item.step}</span>
                    <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
