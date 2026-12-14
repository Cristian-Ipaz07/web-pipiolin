import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, MapPin, MessageCircle, PartyPopper, X } from 'lucide-react';
import config from '../data/pipiolin_config.json';

interface QuoteModalProps {
  open: boolean;
  initialCombo?: string;
  onClose: () => void;
}

export function QuoteModal({ open, initialCombo = '', onClose }: QuoteModalProps) {
  const [comboId, setComboId] = useState(initialCombo || 'combo-2');
  const [eventType, setEventType] = useState(config.eventTypes[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('15:00');
  const [location, setLocation] = useState('Pasto');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setComboId(initialCombo || 'combo-2');
    }
  }, [open, initialCombo]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const activeKey = config.activeSeason as keyof typeof config.seasons;
  const activeCombos = (config.seasons[activeKey] ?? config.seasons.estandar).combos;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError('Por favor selecciona la fecha de tu evento.');
      return;
    }
    if (!time) {
      setError('Por favor indica la hora aproximada.');
      return;
    }
    setError('');

    const selectedObj = activeCombos.find((c) => c.id === comboId);
    const planLabel = selectedObj
      ? `${selectedObj.name} ($${selectedObj.price.toLocaleString('es-CO')} · ${selectedObj.duration})`
      : 'Necesito asesoría para elegir combo';

    const msg = [
      '¡Hola Pipiolín! Quiero cotizar un show con estos datos:',
      `• *Plan:* ${planLabel}`,
      `• *Tipo de evento:* ${eventType}`,
      `• *Fecha:* ${date}`,
      `• *Hora:* ${time}`,
      `• *Lugar / Ciudad:* ${location.trim() || 'Pasto'}`,
    ].join('\n');

    const url = `https://wa.me/${config.contact.whatsappPrimary}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl z-10"
          >
            <button
              onClick={onClose}
              aria-label="Cerrar formulario"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center btn-tactile"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-5 pr-8">
              <span className="inline-block text-[11px] font-mono font-bold text-rose-600 uppercase tracking-wider">
                Filtro Rápido de Reserva
              </span>
              <h3 className="font-display text-2xl font-black text-slate-950 mt-0.5">
                Cuéntanos de tu evento
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Completa estos datos y abrimos tu WhatsApp con el mensaje listo para confirmar disponibilidad.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Combo / Paquete
                </label>
                <select
                  value={comboId}
                  onChange={(e) => setComboId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  {activeCombos.map((c) => {
                    const label = `${c.name} ($${c.price.toLocaleString('es-CO')} · ${c.duration})`;
                    return (
                      <option key={c.id} value={c.id}>
                        {label}
                      </option>
                    );
                  })}
                  <option value="asesoria">
                    Necesito asesoría para elegir combo
                  </option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                  <PartyPopper className="w-3.5 h-3.5 text-rose-600" />
                  Tipo de Evento
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  {config.eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                  <option value="Otro evento especial">Otro evento especial</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    Fecha del Show
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    Hora
                  </label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  Ciudad / Barrio
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ej. Pasto - Barrio Palermo"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

              <button
                type="submit"
                className="btn-tactile w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25"
              >
                <MessageCircle className="w-4 h-4" />
                Enviar Datos a WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
