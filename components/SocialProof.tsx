import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Reveal, Eyebrow, StaggerGroup, StaggerItem, BorderBeam } from '../lib/motion';

const TESTIMONIALS = [
  {
    name: "Dorothy Ginter",
    role: "Oversouth Real Estate",
    quote: "Prime Visuals transformed how we market our $5M+ listings. The video quality is unmatched.",
    image: "https://i.imgur.com/2Ams0o3.jpeg"
  },
  {
    name: "Joseph Picataggi",
    role: "Terra Construction Group",
    quote: "Their content strategy helped us sell out 80% of our new development before construction finished.",
    image: "https://i.imgur.com/uvGVQmm.jpeg"
  },
  {
    name: "Eric Clemente",
    role: "NSE Windows",
    quote: "Fast, professional, and incredibly stylish. They understand the luxury aesthetic perfectly.",
    image: "https://i.imgur.com/88RrglL.jpeg"
  }
];

export const SocialProof: React.FC = () => {
  return (
    <section className="relative w-full px-6 py-28 border-t border-white/5 bg-gradient-to-b from-transparent to-surfaceHighlight/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 mb-14">
          <Reveal from="left" className="max-w-xl">
            <Eyebrow>Testimonials</Eyebrow>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Trusted by Top Producers</h2>
            <p className="text-gray-400 text-lg">Join elite partners who leverage our creative engine to dominate their markets.</p>
          </Reveal>

          <Reveal from="right" className="flex flex-wrap gap-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 items-baseline">
            {/* Brokerage Logos (Styled Text) */}
            <div className="text-xl font-black tracking-[0.2em] uppercase">SERHANT.</div>
            <div className="text-lg font-bold uppercase tracking-wide">NEST SEEKERS</div>
            <div className="text-lg font-bold tracking-tight">KELLER WILLIAMS</div>
          </Reveal>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <StaggerItem key={idx}>
              <div className="glass-panel h-full p-8 rounded-3xl border border-white/10 relative overflow-hidden hover:-translate-y-2 hover:border-prime-500/40 transition-all duration-300 group flex flex-col">
                <BorderBeam />
                <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-prime-500/10 transition-colors" />
                <div className="flex gap-1 text-prime-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg text-gray-200 mb-8 leading-relaxed flex-grow">"{t.quote}"</p>

                <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border border-prime-500/30 object-cover" />
                  <div>
                    <h4 className="font-semibold text-white">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};
