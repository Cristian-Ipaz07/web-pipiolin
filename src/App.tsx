import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MessageCircle } from 'lucide-react';
import config from './data/pipiolin_config.json';
import mascotImg from './assets/pipiolin-mascot.png';
import { HeroChristmasScroll } from './components/HeroChristmasScroll';
import { ShowHighlights } from './components/ShowHighlights';
import { CombosSection } from './components/CombosSection';
import { GalleryBento } from './components/GalleryBento';
import { PipiolinGuide } from './components/PipiolinGuide';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedCombo, setSelectedCombo] = useState('');

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openQuote = (combo = '') => {
    setSelectedCombo(combo);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] light-dots text-slate-900 relative">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FFFDF9]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 min-w-0">
            <img src={mascotImg} alt="Logo Pipiolín" className="w-9 h-9 object-contain shrink-0" />
            <span className="font-display font-extrabold text-lg tracking-tight text-slate-950 truncate">
              Recreaciones <span className="text-rose-600">Pipiolín</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#show-en-vivo" className="hover:text-slate-950 transition-colors">El Show</a>
            <a href="#combos" className="hover:text-slate-950 transition-colors">Combos</a>
            <a href="#galeria" className="hover:text-slate-950 transition-colors">Galería</a>
          </nav>

          <button
            type="button"
            onClick={() => openQuote()}
            className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2 text-xs sm:text-sm font-bold text-white shrink-0 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Cotizar · {config.contact.whatsappDisplay}</span>
          </button>
        </div>
      </header>

      <main>
        {/* Fullscreen Scroll-Driven Christmas Video Hero */}
        <HeroChristmasScroll onOpenQuote={openQuote} />

        {/* Show Highlights with Scroll-Reactive Titles & Transparent Mascot */}
        <ShowHighlights />

        {/* Dynamic Combos from pipiolin_config.json */}
        <CombosSection onSelectCombo={openQuote} />

        {/* Real Events Gallery & Payment Info */}
        <GalleryBento />
      </main>

      {/* Footer (extra bottom padding on mobile so floating WhatsApp button never overlaps) */}
      <footer className="border-t border-slate-200 bg-white pt-10 pb-24 sm:pb-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-slate-950">{config.brand.name}</span>
            <span>·</span>
            <span>Pasto, Nariño</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={config.social.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-950 transition-colors">
              TikTok {config.social.tiktokHandle}
            </a>
            <a href={config.social.facebookShareUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-950 transition-colors">
              Facebook
            </a>
            <button
              type="button"
              onClick={() => openQuote()}
              className="text-emerald-600 hover:text-emerald-700 font-bold"
            >
              WhatsApp {config.contact.whatsappDisplay}
            </button>
          </div>
        </div>
      </footer>

      {/* Animated Cartoon Mascot Following Scroll (Desktop only) */}
      <PipiolinGuide />

      {/* Floating WhatsApp CTA (opens Quote Filter Modal first) */}
      <WhatsAppFloat onClick={() => openQuote()} />

      {/* Pre-WhatsApp Event Filter Modal */}
      <QuoteModal
        open={quoteOpen}
        initialCombo={selectedCombo}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
