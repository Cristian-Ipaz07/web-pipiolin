import { useEffect } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { ArrowDownRight, MessageCircle, Play, Sparkles } from 'lucide-react';
import config from './data/pipiolin_config.json';
import heroImg from './assets/hero-pipiolin.webp';
import mascotImg from './assets/pipiolin-mascot.png';
import { ScrollShowCanvas } from './components/ScrollShowCanvas';
import { CombosSection } from './components/CombosSection';
import { GalleryBento } from './components/GalleryBento';
import { PipiolinGuide } from './components/PipiolinGuide';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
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

  const heroWa = `https://wa.me/${config.contact.whatsappPrimary}?text=${encodeURIComponent(
    'Hola Pipiolín! Quiero consultar disponibilidad para un evento.'
  )}`;

  return (
    <div className="min-h-screen bg-[#05070D] stage-grain text-slate-50 relative">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#05070D]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 min-w-0">
            <img src={mascotImg} alt="Logo Pipiolín" className="w-9 h-9 object-contain shrink-0" />
            <span className="font-display font-extrabold text-lg tracking-tight text-white truncate">
              Recreaciones <span className="text-crimson-500">Pipiolín</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#show-en-vivo" className="hover:text-white transition-colors">El Show</a>
            <a href="#combos" className="hover:text-white transition-colors">Combos</a>
            <a href="#galeria" className="hover:text-white transition-colors">Galería</a>
          </nav>

          <a
            href={heroWa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-crimson-500 hover:bg-crimson-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{config.contact.whatsappDisplay}</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="relative pt-10 pb-20 sm:pt-16 sm:pb-28 px-4 sm:px-6 max-w-6xl mx-auto overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-crimson-500/10 border border-crimson-500/30 text-crimson-500 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PASTO & NARIÑO · SHOW INFANTIL Y FAMILIAR</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.03]">
                Hacemos reír a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-crimson-500 to-amber-400">
                  grandes y chicos
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
                Show de Payaso Pipiolín, títeres, ventriloquia, magia profesional, mini hora loca y lluvia de burbujas. Llevamos sonido, diversión y energía garantizada hasta tu evento.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#combos"
                  className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-crimson-500 hover:bg-crimson-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-crimson-500/25"
                >
                  Ver Combos y Precios
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  href="#show-en-vivo"
                  className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-3.5 text-sm font-semibold text-white"
                >
                  <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
                  Ver Show Interactivo
                </a>
              </div>

              {/* Real Social Proof Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg">
                <div className="rounded-2xl bg-[#0B101B] border border-white/10 p-3.5 min-w-0">
                  <p className="font-display text-2xl font-black text-white truncate">5.5K+</p>
                  <p className="text-[11px] font-mono text-slate-400 truncate">SEGUIDORES TIKTOK</p>
                </div>
                <div className="rounded-2xl bg-[#0B101B] border border-white/10 p-3.5 min-w-0">
                  <p className="font-display text-2xl font-black text-amber-400 truncate">88.9K</p>
                  <p className="text-[11px] font-mono text-slate-400 truncate">ME GUSTA</p>
                </div>
                <div className="rounded-2xl bg-[#0B101B] border border-white/10 p-3.5 min-w-0">
                  <p className="font-display text-2xl font-black text-emerald-400 truncate">369</p>
                  <p className="text-[11px] font-mono text-slate-400 truncate">VIDEOS DE SHOW</p>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-[32px] overflow-hidden border border-white/15 bg-[#0B101B] aspect-[4/5] shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
                <img
                  src={heroImg}
                  alt="Payaso Pipiolín con su títere"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-white text-lg">Sebastián Arias</p>
                    <p className="text-xs font-mono text-amber-400">Payaso Pipiolín · Pasto</p>
                  </div>
                  <img
                    src={mascotImg}
                    alt="Caricatura Pipiolín"
                    className="w-16 h-16 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Scroll-Driven Video Scrubbing Canvas */}
        <ScrollShowCanvas />

        {/* Dynamic Combos from pipiolin_config.json */}
        <CombosSection />

        {/* Real Events Gallery & Payment Info */}
        <GalleryBento />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#05070D] py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white">{config.brand.name}</span>
            <span>·</span>
            <span>Pasto, Nariño</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={config.social.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              TikTok {config.social.tiktokHandle}
            </a>
            <a href={config.social.facebookShareUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Facebook
            </a>
            <a href={heroWa} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 font-semibold">
              WhatsApp {config.contact.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* Animated Cartoon Mascot Following Scroll */}
      <PipiolinGuide />

      {/* Floating WhatsApp CTA */}
      <WhatsAppFloat />
    </div>
  );
}
