import React, { useState, useEffect } from 'react';
import { ArrowRight, X, ExternalLink, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuroraText } from './magicui/AuroraText';
import { PulsatingButton } from './magicui/PulsatingButton';
import { openCalPopup } from '../lib/cal';
import { PageHero, BorderBeam, fadeUp, stagger } from '../lib/motion';



export const Hero: React.FC = () => {
  const [modalType, setModalType] = useState<'social' | null>(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (modalType) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [modalType]);

  const closeModal = () => setModalType(null);


  return (
    <section className="relative w-full">
      <PageHero
        photo="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2500&auto=format&fit=crop"
        photoAlt="Luxury Real Estate Background"
        pill="Built to Close: Next Level Cinematics"
        align="center"
        title={
          <>
            Sell properties <br className="hidden md:block" />
            <AuroraText>faster than ever.</AuroraText>
          </>
        }
        subtitle="We craft cinematic content and data-driven marketing campaigns that turn listings into closings for modern agents and builders."
        after={
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="w-full max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/10 bg-black/40 backdrop-blur-xl divide-y md:divide-y-0 md:divide-x divide-white/10 rounded-3xl overflow-hidden relative"
          >
            <BorderBeam />
            {[
              { value: '$250M+', label: 'Property Value Marketed' },
              { value: '1,000+', label: 'Listings & Builds Captured' },
              { value: '7+ Years', label: 'Real Estate Media Expertise' },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="p-8 flex flex-col items-center justify-center group hover:bg-white/5 transition-colors duration-500">
                <span className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2 tracking-tight group-hover:scale-105 transition-transform duration-300">{s.value}</span>
                <span className="text-xs text-gray-400 uppercase tracking-widest font-medium text-center">{s.label}</span>
              </motion.div>
            ))}
            <motion.div variants={fadeUp} className="p-8 flex flex-col items-center justify-center group hover:bg-white/5 transition-colors duration-500">
              <div className="flex flex-col gap-2 items-center text-center">
                <span className="text-lg font-bold text-white">Agents</span>
                <span className="w-1 h-1 bg-prime-500 rounded-full opacity-50"></span>
                <span className="text-lg font-bold text-white">Builders</span>
                <span className="w-1 h-1 bg-prime-500 rounded-full opacity-50"></span>
                <span className="text-lg font-bold text-white">Developers</span>
              </div>
              <span className="text-xs text-gray-400 uppercase tracking-widest font-medium mt-3 text-center">Our Partners</span>
            </motion.div>
          </motion.div>
        }
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <PulsatingButton onClick={openCalPopup} pulseColor="#cb7a32">
            <span className="relative flex items-center gap-2">
              Book a Strategy Call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </PulsatingButton>

          <button
            onClick={() => setModalType('social')}
            className="group px-8 py-4 rounded-full font-medium text-gray-300 hover:text-white border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all flex items-center gap-3 active:scale-95"
          >
            <Instagram className="w-5 h-5 text-prime-400 group-hover:text-prime-300 transition-colors" />
            <span>Check our Socials</span>
          </button>
        </div>
      </PageHero>

      <div>
        {/* Modal Portal - Social Only */}
        {modalType && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl animate-in fade-in duration-300 p-4 md:p-8">
            <div className="absolute inset-0" onClick={closeModal} />

            <button
              onClick={closeModal}
              className="absolute top-4 right-4 md:top-8 md:right-8 text-white/50 hover:text-white transition-colors z-[110]"
            >
              <X size={32} />
            </button>

            {modalType === 'social' && (
              <div className="relative w-full max-w-md bg-zinc-900/95 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 z-[105] p-8 text-center flex flex-col items-center gap-6 animate-in zoom-in-95 duration-300">
                {/* Background decoration */}
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-prime-500/10 to-transparent pointer-events-none" />
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

                {/* Logo / Profile Pic */}
                <div className="relative w-28 h-28 rounded-full border-4 border-black/50 shadow-xl overflow-hidden bg-black flex items-center justify-center z-10 ring-1 ring-white/10">
                  <img
                    src="/images/logo/PrimeVisualsTPBG.png"
                    alt="Prime Visuals"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>

                <div className="relative z-10 space-y-2">
                  <h3 className="text-3xl font-bold text-white tracking-tight">Prime Visuals</h3>
                  <p className="text-prime-400 font-medium text-sm tracking-wide uppercase">@primevisualsny</p>
                  <p className="text-gray-400 mt-2 text-base leading-relaxed max-w-[280px] mx-auto">
                    Next Level Real Estate Marketing.<br />
                    Cinematic Tours | Branding | Content
                  </p>
                </div>

                <div className="w-full pt-4 space-y-3 relative z-10">
                  <a
                    href="https://instagram.com/primevisualsny"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full flex items-center justify-center gap-3 bg-gradient-to-tr from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:brightness-110 text-white font-bold py-4 px-6 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-900/20"
                  >
                    <Instagram size={22} />
                    <span>Follow on Instagram</span>
                    <ExternalLink size={16} className="opacity-70 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>

                <p className="text-xs text-gray-600 mt-2">
                  Join our community of top producers
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};