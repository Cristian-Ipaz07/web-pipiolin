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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 1.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      {/* Top Navbar: Clean white on mobile (since video starts right below), transparent pills over fullscreen Hero on desktop */}
      <header
        className={`fixed top-0 inset-x-0 z-30 transition-all duration-200 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-[#FFFDF9]/95 backdrop-blur-md shadow-sm'
            : 'bg-[#FFFDF9]/95 md:bg-gradient-to-b md:from-black/45 md:via-black/15 md:to-transparent border-b border-slate-200/70 md:border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <a
            href="#"
            className={`flex items-center gap-2 min-w-0 transition-all ${
              scrolled
                ? ''
                : 'md:bg-slate-950/65 md:backdrop-blur-md md:border md:border-white/15 md:rounded-full md:pl-1.5 md:pr-3.5 md:py-1 md:shadow-lg'
            }`}
          >
            <img src={mascotImg} alt="Logo Pipiolín" className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" />
            <span
              className={`font-display font-extrabold text-base tracking-tight whitespace-nowrap ${
                scrolled ? 'text-slate-950' : 'text-slate-950 md:text-white'
              }`}
            >
              Recreaciones <span className={scrolled ? 'text-rose-600' : 'text-rose-600 md:text-amber-300'}>Pipiolín</span>
            </span>
          </a>

          <nav
            className={`hidden md:flex items-center gap-5 text-sm font-semibold transition-all ${
              scrolled
                ? 'text-slate-600'
                : 'text-white bg-slate-950/65 backdrop-blur-md border border-white/15 rounded-full px-5 py-1.5 shadow-lg'
            }`}
          >
            <a href="#historia" className="hover:opacity-80 transition-opacity">Trayectoria</a>
            <a href="#combos" className="hover:opacity-80 transition-opacity">Combos</a>
            <a href="#galeria" className="hover:opacity-80 transition-opacity">Galería</a>
          </nav>

          <button
            type="button"
            onClick={() => openQuote()}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white shrink-0 shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="sm:hidden">Cotizar</span>
            <span className="hidden sm:inline">Cotizar · {config.contact.whatsappDisplay}</span>
          </button>
        </div>
      </header>

      <main>
        {/* Fullscreen Scroll-Driven Christmas Video Hero */}
        <HeroChristmasScroll onOpenQuote={openQuote} />

        {/* Real Trajectory & Story from PDF + Transparent Mascot */}
        <ShowHighlights />

        {/* Dynamic Combos from pipiolin_config.json */}
        <CombosSection onSelectCombo={openQuote} />

        {/* Real Events Gallery & Payment Info */}
        <GalleryBento />
      </main>

      {/* Footer */}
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

      {/* Floating WhatsApp CTA */}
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
