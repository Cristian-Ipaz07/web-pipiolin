import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import config from '../data/pipiolin_config.json';
import showBosque1 from '../assets/show-bosque-1.webp';
import eventoNina from '../assets/evento-nina.webp';
import eventoAdultos from '../assets/evento-adultos.webp';
import activacionPasto from '../assets/activacion-pasto.webp';
import equipoPipiolin from '../assets/equipo-pipiolin.webp';

export function GalleryBento() {
  return (
    <section id="galeria" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-16">
      {/* Bento Grid de Fotos Reales */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-crimson-500">
              Evidencia Real · Pasto & Nariño
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
              Hacer reír a grandes y chicos
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md">
            Cumpleaños infantiles, 15 años, activaciones empresariales y eventos en municipios de Nariño.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25 }}
            className="md:col-span-7 relative rounded-3xl overflow-hidden border border-white/10 aspect-[16/10] group"
          >
            <img src={equipoPipiolin} alt="Equipo Recreaciones Pipiolín" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
              <div>
                <span className="text-xs font-mono text-amber-400">ELENCO COMPLETO</span>
                <p className="text-white font-display font-bold text-lg">Equipo de Recreación y Animación</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="md:col-span-5 relative rounded-3xl overflow-hidden border border-white/10 aspect-[16/10] md:aspect-auto group"
          >
            <img src={eventoNina} alt="Fiesta infantil en Pasto" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
              <div>
                <span className="text-xs font-mono text-crimson-500">CUMPLEAÑOS</span>
                <p className="text-white font-display font-bold text-lg">Fiestas Temáticas</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.08 }}
            className="md:col-span-4 relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] group"
          >
            <img src={showBosque1} alt="Show de títeres y ventriloquia Pipiolín" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
              <p className="text-white font-display font-bold text-base">Títeres & Ventriloquia</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.11 }}
            className="md:col-span-4 relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] group"
          >
            <img src={eventoAdultos} alt="Dinámicas de integración para adultos" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
              <p className="text-white font-display font-bold text-base">Humor para Adultos & Familias</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.14 }}
            className="md:col-span-4 relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] group"
          >
            <img src={activacionPasto} alt="Botargas y activaciones en Pasto" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
              <p className="text-white font-display font-bold text-base">Botargas & Activaciones en Pasto</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Personajes Adicionales + Cobertura & Pagos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-[#0B101B] border border-white/10 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-white">Personajes Adicionales</h3>
          <div className="flex flex-wrap gap-2">
            {config.additionalCharacters.map((char) => (
              <span key={char} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300">
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-[#0B101B] border border-white/10 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-crimson-500/15 text-crimson-500 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-white">Cobertura Nariño</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Atendemos eventos en <strong className="text-slate-200">Pasto</strong> y municipios cercanos como Taminango, El Remolino, El Peñón y más.
          </p>
        </div>

        <div className="rounded-3xl bg-[#0B101B] border border-white/10 p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-white">Reserva Segura</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Nequi & Daviplata: <span className="font-mono text-white">{config.contact.nequi}</span>
            <br />A nombre de <strong className="text-slate-200">{config.contact.accountHolder}</strong>.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
            <Users className="w-3.5 h-3.5" />
            +5.5K seguidores en TikTok
          </div>
        </div>
      </div>
    </section>
  );
}
