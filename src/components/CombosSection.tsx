import { motion } from 'framer-motion';
import { Check, Clock, MessageCircle, Star } from 'lucide-react';
import config from '../data/pipiolin_config.json';

function formatCOP(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

export function CombosSection() {
  const activeKey = config.activeSeason as keyof typeof config.seasons;
  const activeSeason = config.seasons[activeKey] ?? config.seasons.estandar;
  const combos = activeSeason.combos;

  return (
    <section id="combos" className="relative py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-12">
        <div className="lg:col-span-8 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-mono uppercase tracking-wider font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            {activeSeason.label}
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
            Elige el combo ideal para tu fiesta
          </h2>
          <p className="text-slate-600 text-base max-w-xl">
            Precios claros en Pasto y Nariño. Separa tu fecha con anticipo vía Nequi o Daviplata directo con Sebastián Arias.
          </p>
        </div>

        {/* Mascot pointing directly toward the combos */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden flex items-center justify-center">
            <video
              src="/mascot/pointing.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain mix-blend-multiply pointer-events-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {combos.map((combo, index) => {
          const isHighlighted = Boolean((combo as { highlighted?: boolean }).highlighted);
          const waText = encodeURIComponent(
            `Hola Pipiolín! Vi tu página web y quiero cotizar el ${combo.name} (${combo.duration} - ${formatCOP(combo.price)}) para mi evento.`
          );
          const waHref = `https://wa.me/${config.contact.whatsappPrimary}?text=${waText}`;

          return (
            <motion.div
              key={combo.id}
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 border min-w-0 ${
                isHighlighted
                  ? 'bg-white border-rose-500 ring-2 ring-rose-500/20 shadow-[0_24px_60px_rgba(225,29,72,0.12)] lg:-translate-y-2'
                  : 'bg-white border-slate-200/90 shadow-[0_12px_36px_rgba(15,23,42,0.05)]'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`font-mono text-xs uppercase tracking-wider px-2.5 py-1 rounded-md font-bold ${
                      isHighlighted
                        ? 'bg-rose-50 text-rose-600 border border-rose-200'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {combo.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                    <Clock className="w-3.5 h-3.5" />
                    {combo.duration}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-slate-950">{combo.name}</h3>

                <div className="mt-3 mb-6 flex items-baseline gap-2 min-w-0">
                  <span className="font-display text-4xl font-black tracking-tight text-slate-950 truncate">
                    {formatCOP(combo.price)}
                  </span>
                  <span className="text-xs font-mono text-slate-500">COP</span>
                </div>

                <ul className="space-y-2.5 mb-8">
                  {combo.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-tactile w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold ${
                  isHighlighted
                    ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-600/25'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                Reservar {combo.name}
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
