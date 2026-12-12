import { MessageCircle } from 'lucide-react';
import config from '../data/pipiolin_config.json';

export function WhatsAppFloat() {
  const msg = encodeURIComponent(
    'Hola Pipiolín! Vi tu página web y quiero cotizar un show infantil para mi evento.'
  );
  const href = `https://wa.me/${config.contact.whatsappPrimary}?text=${msg}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 btn-tactile group flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-3 shadow-[0_12px_32px_rgba(16,185,129,0.4)]"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
      </span>
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm hidden sm:inline">Cotizar Show</span>
    </a>
  );
}
