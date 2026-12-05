import React from 'react';
import { CheckCircle2, Target, Users, Zap, Layers, Star, Briefcase } from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { openCalPopup } from '../lib/cal';
import { PageHero, Reveal, Eyebrow, SectionHeading, StaggerGroup, StaggerItem, GlassCard, ZoomPhoto, PhotoBanner, ShineButton, GhostButton, unsplash } from '../lib/motion';

export const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* 1. Hero Section (Clear + Authority) */}
      <PageHero
        photo="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop"
        photoAlt="Luxury Real Estate"
        pill="About Prime Visuals"
        align="center"
        title={
          <>
            Built for the brands <br />
            building the <span className="text-gradient-gold">future of real estate.</span>
          </>
        }
        subtitle="Prime Visuals is a modern media and marketing collective specializing in high-impact visual content for real estate agents, builders, developers, and construction brands who want to stand out in a saturated market."
      />

      {/* 2. The Problem (Relatable Pain) */}
      <section className="py-32 px-6 max-w-4xl mx-auto text-center relative z-10">
        {/* Soft animated gradient background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-prime-500/5 rounded-full blur-[120px] -z-10" />

        <Reveal>
        <Eyebrow>The Problem</Eyebrow>
        <h2 className="text-3xl md:text-5xl font-bold mb-10 leading-tight">
          Today’s buyers don’t respond to <br className="hidden md:block" />
          <span className="text-gray-600 line-through decoration-prime-500/50 decoration-2">generic listing photos</span> or <span className="text-gray-600 line-through decoration-prime-500/50 decoration-2">outdated marketing</span>.
        </h2>
        <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
          Realtors struggle to stand out online. Builders struggle to tell their story. Developers struggle to convey scale, quality, and vision.
        </p>
        <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full border border-prime-500/30 bg-prime-500/10 backdrop-blur-md animate-[float_4s_ease-in-out_infinite]">
          <span className="text-prime-300 font-semibold tracking-wide">That’s where Prime Visuals comes in.</span>
        </div>
        </Reveal>
      </section>

      {/* 3. What Prime Visuals Actually Is (Positioning) */}
      <section className="py-32 px-6 bg-surfaceHighlight/5 border-y border-white/5 relative overflow-hidden">
        {/* Grid shimmer background */}
        <div className="absolute inset-0 bg-grid opacity-[0.03]" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <Reveal from="left">
            <div className="inline-flex items-center gap-2 mb-8 text-prime-400 px-3 py-1 bg-prime-500/10 rounded-full border border-prime-500/20">
              <Layers size={16} />
              <span className="uppercase tracking-widest text-xs font-bold">Our DNA</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              More than content. <br />
              A <span className="text-gradient-gold">strategic media partner.</span>
            </h2>

            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Prime Visuals is not a production house—and not a social media agency. We work at the intersection of strategy, storytelling, and visual execution, helping real estate professionals and construction brands:
            </p>

            <StaggerGroup as="ul" className="space-y-6">
              {[
                'Attract higher-quality buyers',
                'Win more listings and contracts',
                'Build long-term brand authority'
              ].map((item, i) => (
                <StaggerItem as="li" key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-prime-500/10 border border-prime-500/20 flex items-center justify-center group-hover:bg-prime-500/20 transition-colors duration-300">
                    <CheckCircle2 size={18} className="text-prime-400" />
                  </div>
                  <span className="text-xl text-gray-200 font-medium group-hover:text-white transition-colors">{item}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div className="mt-10 pt-10 border-t border-white/5">
              <p className="text-white font-medium text-lg italic">"Every asset we create is designed with one goal: impact that converts."</p>
            </div>
          </Reveal>

          <Reveal from="right">
          <div className="relative aspect-[4/5] lg:aspect-square rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop" alt="Strategy Session" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

            {/* Hover Card Lift Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-prime-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="absolute bottom-10 left-10 right-10">
              <div className="inline-block px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg text-sm text-gray-300 mb-4">
                Strategic Planning
              </div>
              <h3 className="text-3xl font-bold text-white">Precision execution starts before we ever pick up a camera.</h3>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Who You Serve (Split by Audience) */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <SectionHeading eyebrow="Who We Serve" title="Tailored for the Best" subtitle="Specialized workflows for specific industry needs." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {[
            {
              title: 'Realtors & Brokerages',
              icon: Users,
              photo: unsplash('1600210492486-724fe5c67fb0', 1200),
              items: ['Listing photography & cinematic video', 'High-engagement Instagram & TikTok reels', 'Personal brand content', 'Social-first listing marketing'],
              footer: 'Helping agents sell faster, win more listings, and stay top-of-mind.',
            },
            {
              title: 'Builders, Developers & Contractors',
              icon: Briefcase,
              photo: unsplash('1503387762-592deb58ef4e', 1200),
              items: ['Project documentation', 'Brand films & reels', 'Job-site progress content', 'Long-term monthly retainers'],
              footer: 'Helping construction brands showcase quality, scale, and craftsmanship.',
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} from={idx === 0 ? 'left' : 'right'} className="h-full">
                <GlassCard className="h-full flex flex-col group hover:border-prime-500/40 transition-colors duration-500">
                  <div className="relative h-56 overflow-hidden">
                    <ZoomPhoto src={card.photo} alt={card.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/30 to-transparent" />
                    <div className="absolute bottom-4 left-8 w-14 h-14 rounded-2xl bg-prime-500/20 border border-prime-500/40 backdrop-blur-md flex items-center justify-center text-prime-300">
                      <Icon size={26} />
                    </div>
                  </div>
                  <div className="p-8 md:p-10 flex flex-col flex-grow">
                    <h3 className="text-3xl font-bold mb-6 text-white">{card.title}</h3>
                    <StaggerGroup as="ul" className="space-y-4 mb-10 flex-grow">
                      {card.items.map((item) => (
                        <StaggerItem as="li" key={item} className="flex items-center gap-3 text-gray-300">
                          <CheckCircle2 size={18} className="text-prime-500 shrink-0" />
                          <span>{item}</span>
                        </StaggerItem>
                      ))}
                    </StaggerGroup>
                    <div className="pt-8 border-t border-white/10 mt-auto">
                      <p className="text-prime-300 font-medium tracking-wide">{card.footer}</p>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. Your Philosophy */}
      <section className="py-32 px-6 bg-black/30 border-y border-white/5 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -z-10 opacity-30" />

        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="How We Think" title="Our Philosophy" />

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Attention is earned, not assumed', icon: <Zap size={22} /> },
              { title: 'Quality visuals signal quality work', icon: <Star size={22} /> },
              { title: 'Consistency beats one-off content', icon: <Target size={22} /> },
              { title: 'Strategy comes before the camera', icon: <Layers size={22} /> },
            ].map((item, i) => (
              <StaggerItem key={i} className="h-full">
                <div className="relative h-full p-8 rounded-3xl border border-white/10 bg-white/[0.03] flex flex-col gap-6 hover:border-prime-500/40 transition-all duration-300 group hover:-translate-y-1 overflow-hidden">
                  <span className="absolute top-6 right-8 text-6xl font-bold text-white/5">0{i + 1}</span>
                  <div className="w-12 h-12 rounded-2xl bg-prime-500/15 border border-prime-500/30 flex items-center justify-center text-prime-400 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h4 className="font-bold text-xl text-gray-100 group-hover:text-white transition-colors">{item.title}</h4>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="text-center mt-16">
            <p className="text-xl md:text-2xl text-gray-400 font-light italic">
              "We don’t chase trends—we translate them into results."
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. Founders / Leadership Section */}
      <section className="py-32 px-6 max-w-6xl mx-auto text-center">
        <SectionHeading
          eyebrow="Leadership"
          title="Led by creatives who understand the market."
          subtitle="Founded by industry professionals with deep roots in real estate media and branding, Prime Visuals was built to raise the standard of how properties and projects are marketed."
        />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center justify-center max-w-6xl mx-auto">
          <StaggerItem className="group cursor-default">
            <div className="w-56 h-56 mx-auto rounded-full overflow-hidden border-2 border-white/10 mb-8 relative ring-4 ring-white/5 group-hover:ring-prime-500/20 transition-all duration-500">
              <img src="/images/about/matths.png" alt="Matei Mazaran" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-prime-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Matei Mazaran</h3>
            <p className="text-prime-400 text-sm font-bold uppercase tracking-widest">Co-Founder</p>
          </StaggerItem>

          <StaggerItem className="group cursor-default">
            <div className="w-56 h-56 mx-auto rounded-full overflow-hidden border-2 border-white/10 mb-8 relative ring-4 ring-white/5 group-hover:ring-prime-500/20 transition-all duration-500">
              <img src="/images/about/AngieHeadshot.png" alt="Angie Mazaran" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-prime-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Angie Mazaran</h3>
            <p className="text-prime-400 text-sm font-bold uppercase tracking-widest">Co-Founder</p>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* 7. Why Clients Choose Prime Visuals */}
      <section className="py-24 px-6 max-w-5xl mx-auto border-t border-white/5">
        <Reveal from="scale">
        <GlassCard highlight className="p-8 md:p-16">
          <Eyebrow><span className="block text-center">Why Us</span></Eyebrow>
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center tracking-tight">Why top producers choose Prime Visuals</h2>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {[
              'Trusted by agents, builders, and developers across New York',
              'Designed for modern platforms and buyer behavior',
              'Flexible monthly retainers or per-project pricing',
              'White-glove production experience'
            ].map((text, i) => (
              <StaggerItem key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <CheckCircle2 size={22} className="text-prime-500 shrink-0" />
                <span className="text-gray-200 text-lg">{text}</span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </GlassCard>
        </Reveal>
      </section>

      {/* 8. Call to Action */}
      <div className="pt-8">
        <PhotoBanner
          photo={unsplash('1600047509807-ba8f99d2cdde', 2200)}
          title="Let’s elevate how you’re seen."
          text="Whether you’re selling a property or building one, Prime Visuals helps you show up at the level your brand deserves."
        >
          <ShineButton onClick={() => openCalPopup()}>Schedule a Discovery Call</ShineButton>
          <GhostButton onClick={() => navigate('/CaseStudies')}>View Our Work</GhostButton>
        </PhotoBanner>
      </div>
    </div>
  );
};