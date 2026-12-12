import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatProps {
  onClick: () => void;
}

export function WhatsAppFloat({ onClick }: WhatsAppFloatProps) {
  const [visibleOnMobile, setVisibleOnMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisibleOnMobile(window.scrollY > window.innerHeight * 1.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Cotizar por WhatsApp"
      className={`fixed bottom-5 right-5 z-40 btn-tactile group items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-3 shadow-[0_12px_32px_rgba(16,185,129,0.4)] ${
        visibleOnMobile ? 'flex' : 'hidden sm:flex'
      }`}
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
      </span>
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm hidden sm:inline">Cotizar Show</span>
    </button>
  );
}
