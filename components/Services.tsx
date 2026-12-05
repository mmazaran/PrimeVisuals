import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Ruler, CheckCircle2, Zap, Briefcase } from 'lucide-react';
import { CTA } from './CTA';
import {
  PageHero,
  SectionHeading,
  PillTabs,
  Reveal,
  StaggerGroup,
  StaggerItem,
  GlassCard,
  ZoomPhoto,
  BookCallButton,
  GhostButton,
  fadeUp,
  stagger,
  unsplash,
  EASE,
} from '../lib/motion';

const SERVICE_TABS = [
  {
    id: 'real-estate',
    label: 'Real Estate',
    icon: Camera,
    photo: unsplash('1613490493576-7fde63acd811', 1400),
    description:
      'For agents who demand the spotlight. We build cinematic identities that separate you from the noise. Our listing content is designed not just to show a home, but to sell a lifestyle.',
    features: [
      'Trend-Defining Vertical Reels',
      'Cinematic 4K Listing Tours',
      'HDR Bracketed Photography',
      'AI Virtual Staging & Twilight',
      'Agent Brand Identity Packages',
    ],
  },
  {
    id: 'builders',
    label: 'Builders & Developers',
    icon: Ruler,
    photo: unsplash('1503387762-592deb58ef4e', 1400),
    description:
      'Documenting the art of construction. We partner with architects, builders, and developers to turn active job sites and finished masterpieces into powerful client-acquisition assets.',
    features: [
      'Project Lifecycle Documentation',
      'Architectural Showcase Films',
      'Before & After Transformations',
      'Trend-Defining Vertical Reels',
      'Portfolio Asset Creation',
    ],
  },
];

const MODELS = [
  {
    title: 'Monthly Retainer',
    subtitle: 'The Growth Partner',
    icon: Zap,
    highlight: true,
    features: [
      'Consistency generates compounding business',
      'Most cost-effective (Save up to 30%)',
      'Priority scheduling & Turnaround',
      'Dedicated creative strategy sessions',
      'Monthly analytics & performance review',
    ],
  },
  {
    title: 'Project Basis',
    subtitle: 'The Sprint',
    icon: Briefcase,
    highlight: false,
    features: [
      'Flexible pay-per-shoot structure',
      'Ideal for standalone projects',
      'Standard 72-hour delivery window',
      'Professional high-impact assets',
      'No long-term commitment required',
    ],
  },
];

export const Services: React.FC = () => {
  const [activeId, setActiveId] = useState(SERVICE_TABS[0].id);
  const active = SERVICE_TABS.find((t) => t.id === activeId)!;

  return (
    <div className="w-full pb-8">
      <PageHero
        photo={unsplash('1600596542815-27b88e39e1d7', 2500)}
        photoAlt="Modern home exterior"
        pill="Our Expertise"
        title={
          <>
            Precision Content for the <br className="hidden md:block" />
            <span className="text-gradient-gold">Built World.</span>
          </>
        }
        subtitle="We don't just capture spaces; we engineer visual narratives that drive sales, elevate brands, and define market trends."
      >
        <BookCallButton />
        <GhostButton onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
          Explore Services
        </GhostButton>
      </PageHero>

      {/* Main services (tabbed) */}
      <section id="services" className="relative max-w-7xl mx-auto px-6 py-28 scroll-mt-24">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-prime-600/10 blur-[140px] rounded-full -z-10 pointer-events-none" />
        <SectionHeading eyebrow="Who We Serve" title="Two specialties. One standard." />

        <PillTabs tabs={SERVICE_TABS} active={activeId} onChange={setActiveId} layoutId="servicesTab" />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-8"
          >
            <div className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-[360px] group">
              <div className="absolute inset-0">
                <ZoomPhoto src={active.photo} alt={active.label} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <h3 className="text-3xl font-bold">{active.label}</h3>
              </div>
            </div>

            <GlassCard className="lg:col-span-3 p-8 md:p-10 flex flex-col">
              <p className="text-gray-300 text-lg leading-relaxed mb-8">{active.description}</p>
              <motion.ul initial="hidden" animate="show" variants={stagger} className="divide-y divide-white/5 mb-8">
                {active.features.map((f) => (
                  <motion.li
                    key={f}
                    variants={fadeUp}
                    className="flex items-center gap-3 px-2 py-4 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    <CheckCircle2 size={20} className="text-prime-500 shrink-0" />
                    <span className="text-white font-medium">{f}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-auto">
                <BookCallButton
                  label={`Book a ${active.label} Consult`}
                  notes={`Interested in: ${active.label} services`}
                  variant="gold"
                />
              </div>
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Engagement models */}
      <section className="max-w-6xl mx-auto px-6 pb-28">
        <SectionHeading
          eyebrow="Engagement"
          title="Flexible Investment Models"
          subtitle="Choose the pace that fits your business growth. We prioritize long-term partnerships that yield compounding returns."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MODELS.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.title} from={i === 0 ? 'left' : 'right'} className="h-full">
                <GlassCard highlight={m.highlight} beam={m.highlight} className="p-8 md:p-10 h-full flex flex-col">
                  {m.highlight && (
                    <span className="self-start bg-prime-500 text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase shadow-lg shadow-prime-500/30 mb-6">
                      Most Popular
                    </span>
                  )}
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h3 className="text-3xl font-bold mb-2">{m.title}</h3>
                      <p className={`text-sm font-bold uppercase tracking-widest ${m.highlight ? 'text-prime-300' : 'text-gray-400'}`}>
                        {m.subtitle}
                      </p>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                        m.highlight ? 'bg-prime-500/15 border-prime-500/30 text-prime-400' : 'bg-white/5 border-white/10 text-gray-400'
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                  </div>

                  <StaggerGroup as="ul" className="space-y-3 mb-8">
                    {m.features.map((f) => (
                      <StaggerItem as="li" key={f} className="flex items-start gap-3 text-gray-200">
                        <CheckCircle2 size={20} className={`shrink-0 mt-0.5 ${m.highlight ? 'text-prime-500' : 'text-gray-500'}`} />
                        <span>{f}</span>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>

                  <div className="mt-auto pt-6 border-t border-white/10">
                    <BookCallButton
                      label={`Start with ${m.title}`}
                      notes={`Interested in: ${m.title} (${m.subtitle})`}
                      variant={m.highlight ? 'gold' : 'light'}
                    />
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-sm text-gray-500 italic border border-white/5 inline-block px-6 py-2 rounded-full bg-black/30 backdrop-blur-md">
            * Detailed pricing structures available upon consultation call.
          </p>
        </Reveal>
      </section>

      {/* Bottom CTA */}
      <CTA />
    </div>
  );
};
