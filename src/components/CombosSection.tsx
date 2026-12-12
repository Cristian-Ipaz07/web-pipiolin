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
    <section id="combos" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-mono uppercase tracking-wider">
          <Star className="w-3.5 h-3.5 fill-amber-400" />
          {activeSeason.label}
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Elige el combo ideal para tu fiesta
        </h2>
        <p className="text-slate-400 text-base">
          Precios transparentes en Pasto. Separa tu fecha con anticipo vía Nequi o Daviplata directo con Sebastián Arias.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {combos.map((combo, index) => {
          const isHighlighted = Boolean((combo as { highlighted?: boolean }).highlighted);
          const waText = encodeURIComponent(
            `Hola Pipiolín! Vi su página web y quiero cotizar el ${combo.name} (${combo.duration} - ${formatCOP(combo.price)}) para mi evento.`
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
                  ? 'bg-gradient-to-b from-[#161B2E] to-[#0B101B] border-crimson-500/60 shadow-[0_20px_60px_rgba(244,63,94,0.18)] lg:-translate-y-2'
                  : 'bg-[#0B101B]/90 border-white/10'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/10">
                    {combo.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-400">
                    <Clock className="w-3.5 h-3.5" />
                    {combo.duration}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-white">{combo.name}</h3>

                <div className="mt-3 mb-6 flex items-baseline gap-2 min-w-0">
                  <span className="font-display text-4xl font-black tracking-tight text-white truncate">
                    {formatCOP(combo.price)}
                  </span>
                  <span className="text-xs font-mono text-slate-400">COP</span>
                </div>

                <ul className="space-y-2.5 mb-8">
                  {combo.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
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
                    ? 'bg-crimson-500 hover:bg-crimson-600 text-white shadow-lg shadow-crimson-500/25'
                    : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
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
