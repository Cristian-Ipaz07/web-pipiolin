import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import config from '../data/pipiolin_config.json';
import heroImg from '../assets/hero-pipiolin.webp';
import showBosque1 from '../assets/show-bosque-1.webp';
import eventoNina from '../assets/evento-nina.webp';
import eventoAdultos from '../assets/evento-adultos.webp';
import activacionPasto from '../assets/activacion-pasto.webp';

export function GalleryBento() {
  return (
    <section id="galeria" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-16">
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-rose-600 font-bold">
              Evidencia Real · Pasto & Nariño
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-950 mt-1">
              Momentos reales en cada evento
            </h2>
          </div>
          <p className="text-slate-600 text-sm max-w-md">
            Cumpleaños infantiles, 15 años, eventos empresariales y municipios de Nariño, Cauca y Putumayo. <span className="text-rose-600 font-semibold">(Próximamente: videos de risas en vivo).</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25 }}
            className="md:col-span-7 relative rounded-3xl overflow-hidden border border-slate-200 aspect-[16/10] group shadow-sm"
          >
            <img src={heroImg} alt="Payaso Pipiolín con títere en Pasto" loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-5">
              <div>
                <span className="text-xs font-mono text-amber-300 font-bold">SHOW PRINCIPAL</span>
                <p className="text-white font-display font-bold text-lg">Sebastián Arias · Payaso Pipiolín</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="md:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200 aspect-[16/10] md:aspect-auto group shadow-sm"
          >
            <img src={eventoNina} alt="Fiesta infantil en Pasto" loading="lazy" decoding="async" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-5">
              <div>
                <span className="text-xs font-mono text-rose-300 font-bold">CUMPLEAÑOS</span>
                <p className="text-white font-display font-bold text-lg">Fiestas Temáticas</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.08 }}
            className="md:col-span-4 relative rounded-3xl overflow-hidden border border-slate-200 aspect-[4/3] group shadow-sm"
          >
            <img src={showBosque1} alt="Show de títeres y ventriloquia Pipiolín" loading="lazy" decoding="async" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-4">
              <p className="text-white font-display font-bold text-base">Títeres & Ventriloquia</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.11 }}
            className="md:col-span-4 relative rounded-3xl overflow-hidden border border-slate-200 aspect-[4/3] group shadow-sm"
          >
            <img src={eventoAdultos} alt="Dinámicas de integración para adultos" loading="lazy" decoding="async" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-4">
              <p className="text-white font-display font-bold text-base">Humor para Adultos & Familias</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.14 }}
            className="md:col-span-4 relative rounded-3xl overflow-hidden border border-slate-200 aspect-[4/3] group shadow-sm"
          >
            <img src={activacionPasto} alt="Botargas y activaciones en Pasto" loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-4">
              <p className="text-white font-display font-bold text-base">Botargas & Activaciones en Pasto</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Personajes Adicionales + Cobertura & Pagos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-white border border-slate-200/90 p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-950">Personajes Adicionales</h3>
          <div className="flex flex-wrap gap-2">
            {config.additionalCharacters.map((char) => (
              <span key={char} className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-medium text-slate-700">
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200/90 p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-950">Cobertura Nariño</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Atendemos eventos en <strong className="text-slate-900">Pasto</strong> y municipios cercanos como Taminango, El Remolino, El Peñón y más.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200/90 p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-950">Reserva Segura</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Nequi & Daviplata: <span className="font-mono font-bold text-slate-950">{config.contact.nequi}</span>
            <br />A nombre de <strong className="text-slate-900">{config.contact.accountHolder}</strong>.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
            <Users className="w-3.5 h-3.5" />
            +5.5K seguidores en TikTok
          </div>
        </div>
      </div>
    </section>
  );
}
