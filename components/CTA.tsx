import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { mountCalInline, CAL_LINK } from '../lib/cal';

export const CTA: React.FC = () => {
  const calRef = useRef<HTMLDivElement>(null);
  const [embedFailed, setEmbedFailed] = useState(false);

  useEffect(() => {
    const el = calRef.current;
    if (!el) return;
    let tries = 0;
    let timer: number | undefined;
    // Wait briefly for the Cal.com loader from index.html if it isn't ready yet
    const tryMount = () => {
      if (mountCalInline(el)) return;
      if (++tries > 20) { setEmbedFailed(true); return; }
      timer = window.setTimeout(tryMount, 250);
    };
    tryMount();
    return () => {
      if (timer) window.clearTimeout(timer);
      el.innerHTML = '';
    };
  }, []);

  return (
    <section className="w-full px-6 py-32 max-w-7xl mx-auto relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-prime-600/10 blur-[120px] rounded-full -z-10 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Copy */}
        <div className="text-left">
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
        </div>

        {/* Right Side: Cal.com booking calendar */}
        <div className="relative">
          <div className="glass-panel p-2 md:p-4 rounded-3xl border border-white/10 bg-black/40 shadow-2xl relative overflow-hidden">
            {/* Border Beam Effect */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-prime-400/50 to-transparent translate-x-[-100%] animate-[beam_3s_infinite]" />
            </div>

            {embedFailed ? (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <p className="text-gray-400 mb-6">The booking calendar couldn't load here.</p>
                <a
                  href={`https://cal.com/${CAL_LINK}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:scale-[1.02] transition-all"
                >
                  Book Your Strategy Session
                </a>
              </div>
            ) : (
              <div ref={calRef} className="w-full min-h-[600px] overflow-auto rounded-2xl" />
            )}
          </div>

          {/* Decorative floating elements behind form */}
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-prime-500/20 rounded-full blur-2xl -z-10 animate-pulse-slow" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow delay-1000" />
        </div>
      </div>
    </section>
  );
};