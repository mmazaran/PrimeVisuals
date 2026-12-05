import React from 'react';
import { Sparkles } from 'lucide-react';
import { CAL_LINK } from '../lib/cal';
import { Reveal } from '../lib/motion';

// Plain iframe (not Cal's embed script) so this section can never trigger the popup.
const CAL_IFRAME_SRC = `https://cal.com/${CAL_LINK}?theme=dark&layout=month_view`;

export const CTA: React.FC = () => {
  return (
    <section className="w-full px-6 py-32 max-w-7xl mx-auto relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-prime-600/10 blur-[120px] rounded-full -z-10 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Copy */}
        <Reveal from="left" className="text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6 backdrop-blur-sm">
            <Sparkles size={14} className="text-prime-400" />
            <span className="text-xs font-medium text-prime-200 uppercase tracking-wider">Brand Audit</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
            Unlock your brand's <br/> <span className="text-gradient-gold">true potential.</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
            Find out how your business can achieve better engagement and wider market reach. Pick a time to book your free strategy session and start your transformation.
          </p>

          <div className="hidden lg:block space-y-4">
            <div className="flex items-center gap-4 text-sm text-gray-500">
               <div className="w-8 h-[1px] bg-white/10"></div>
               <p>Free Strategy Session Included</p>
            </div>
             <div className="flex items-center gap-4 text-sm text-gray-500">
               <div className="w-8 h-[1px] bg-white/10"></div>
               <p>Custom Engagement Roadmap</p>
            </div>
          </div>
        </Reveal>

        {/* Right Side: Cal.com booking calendar */}
        <Reveal from="right" className="relative">
          <div className="glass-panel p-2 md:p-4 rounded-3xl border border-white/10 bg-black/40 shadow-2xl relative overflow-hidden">
            {/* Border Beam Effect */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-prime-400/50 to-transparent translate-x-[-100%] animate-[beam_3s_infinite]" />
            </div>

            <iframe
              src={CAL_IFRAME_SRC}
              title="Book a strategy session with Prime Visuals"
              loading="lazy"
              className="w-full h-[700px] rounded-2xl border-0 bg-transparent"
            />
            <p className="text-center text-xs text-gray-500 mt-3">
              Calendar not loading?{' '}
              <a href={`https://cal.com/${CAL_LINK}`} target="_blank" rel="noopener noreferrer" className="text-prime-400 hover:text-prime-300 underline underline-offset-4">
                Book on Cal.com
              </a>
            </p>
          </div>

          {/* Decorative floating elements behind form */}
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-prime-500/20 rounded-full blur-2xl -z-10 animate-pulse-slow" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow delay-1000" />
        </Reveal>
      </div>
    </section>
  );
};