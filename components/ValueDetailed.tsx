import React from 'react';
import { Camera, TrendingUp, Sparkles, Share2, Layers, ArrowUpRight } from 'lucide-react';
import { SectionHeading, StaggerGroup, StaggerItem, ZoomPhoto, unsplash } from '../lib/motion';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  colSpan?: string;
  photo: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, colSpan = 'col-span-1', photo }) => (
  <StaggerItem className={colSpan}>
  <div className="group relative h-full min-h-[340px] rounded-3xl overflow-hidden border border-white/10 hover:border-prime-500/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)]">
    <div className="absolute inset-0">
      <ZoomPhoto src={photo} alt={title} className="opacity-50 group-hover:opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10" />
    </div>

    <div className="relative z-10 h-full p-8 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div className="w-12 h-12 rounded-2xl bg-prime-500/15 border border-prime-500/30 flex items-center justify-center backdrop-blur-md">
          <div className="text-prime-400 group-hover:scale-110 transition-transform duration-300">{icon}</div>
        </div>
        <div className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-prime-300">
          <ArrowUpRight size={18} />
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-3 text-white">{title}</h3>
        <p className="text-gray-300 leading-relaxed text-sm md:text-base">{description}</p>
      </div>
    </div>
  </div>
  </StaggerItem>
);

export const ValueDetailed: React.FC = () => {
  return (
    <section className="relative w-full px-6 py-28 max-w-7xl mx-auto">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-prime-600/10 blur-[140px] rounded-full -z-10 pointer-events-none" />

      <SectionHeading
        eyebrow="What We Do"
        title={<>Built for the <span className="text-gradient-gold">Modern Deal</span></>}
        subtitle="We don't just take photos. We create a comprehensive digital ecosystem for every property, ensuring maximum visibility and engagement."
      />

      <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard
          title="Cinematic Production"
          description="High-end video tours, aerial drone footage, and 4K photography that capture the soul of the property."
          icon={<Camera size={24} />}
          colSpan="md:col-span-2"
          photo={unsplash('1600585154340-be6161a56a0c', 1400)}
        />
        <FeatureCard
          title="Viral Content Strategy"
          description="Short-form vertical video optimized for Instagram Reels and TikTok to drive organic reach."
          icon={<Share2 size={24} />}
          photo={unsplash('1600607687939-ce8a6c25118c', 900)}
        />
        <FeatureCard
          title="Brand Architecture"
          description="Cohesive visual identity and style guides for your agency or development."
          icon={<Layers size={24} />}
          photo={unsplash('1600566753190-17f0baa2a6c3', 900)}
        />
        <FeatureCard
          title="AI-Enhanced Editing"
          description="Virtual staging, decluttering, and twilight conversions delivered in 24 hours."
          icon={<Sparkles size={24} />}
          photo={unsplash('1600210492486-724fe5c67fb0', 900)}
        />
        <FeatureCard
          title="Performance Analytics"
          description="Real-time dashboards tracking engagement, leads, and conversion metrics across all platforms."
          icon={<TrendingUp size={24} />}
          photo={unsplash('1542744173-8e7e53415bb0', 900)}
        />
      </StaggerGroup>
    </section>
  );
};
