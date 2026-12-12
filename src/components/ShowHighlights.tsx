import { useState } from 'react';
import { Award, HeartHandshake, Sparkles } from 'lucide-react';
import { TransparentMascot } from './TransparentMascot';

const MILESTONES = [
  {
    tag: 'DESDE LOS 11 AÑOS',
    title: 'Más de 5 años como Payaso Pipiolín',
    desc: 'Sebastián Camilo Arias empezó a hacer reír en teatros, escuelas y espacios públicos desde los 11 años. Hoy lleva un show profesional lleno de humor sano, títeres y alegría por Pasto, Nariño, Cauca y Putumayo.',
    icon: Sparkles,
    color: 'bg-rose-50 text-rose-600 border-rose-200',
  },
  {
    tag: 'MAGIA CERTIFICADA',
    title: 'Formado en el Círculo Mágico Abracadabra',
    desc: 'Graduado en Niveles 1 y 2 de Magia Básica y Avanzada bajo la dirección del Mago Oswin: magia de salón, magia cómica y manipulación de cartas para sorprender a niños y adultos.',
    icon: Award,
    color: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    tag: 'LABOR SOCIAL',
    title: 'Fundación Pajiel & Hogar de Cristo',
    desc: 'Más de 3 años regalando sonrisas y valores a niños de escasos recursos en la Fundación Pajiel, además de jornadas de rumba terapia y recreación para los abuelitos del Hogar de Cristo.',
    icon: HeartHandshake,
    color: 'bg-sky-50 text-sky-600 border-sky-200',
  },
];

export function ShowHighlights() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="historia" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Transparent Animated Mascot + Real Quote */}
        <div className="lg:col-span-5 flex flex-col items-center text-center">
          <TransparentMascot name="magic" className="w-60 h-60 sm:w-72 sm:h-72 object-contain" />
          <blockquote className="mt-3 max-w-sm rounded-2xl bg-white border border-slate-200/90 px-5 py-3.5 shadow-sm text-sm italic text-slate-700">
            "Ser payaso no solo es mi trabajo, es mi pasión. Mi objetivo es que cada persona se vaya con una sonrisa inolvidable."
            <footer className="mt-1.5 not-italic text-xs font-bold text-rose-600">
              — Sebastián Camilo Arias · Payaso Pipiolín
            </footer>
          </blockquote>
        </div>

        {/* Right: Real Trajectory Milestones from PDF */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-rose-600 font-bold">
              Nuestra Trayectoria Real
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-950 mt-1 leading-tight">
              Años haciendo reír con pasión, magia y valores
            </h2>
          </div>

          <div className="space-y-3.5">
            {MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selected === idx;
              return (
                <button
                  key={item.tag}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 flex items-start gap-4 btn-tactile ${
                    isSelected
                      ? 'bg-white border-rose-400 ring-2 ring-rose-500/15 shadow-md'
                      : 'bg-white/80 border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-500">{item.tag}</span>
                    <h3 className="font-display text-lg font-bold text-slate-950">{item.title}</h3>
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
