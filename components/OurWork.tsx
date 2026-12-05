import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Maximize2, X, Play, Home, HardHat, Ruler, PartyPopper, LayoutGrid } from 'lucide-react';
import {
  PageHero,
  SectionHeading,
  PillTabs,
  Reveal,
  PhotoBanner,
  ShineButton,
  GhostButton,
  Photo,
  BorderBeam,
  unsplash,
  EASE,
} from '../lib/motion';
import { openCalPopup } from '../lib/cal';

// ---------------------------------------------------------------------------
// MEDIA LIST — edit this to add your videos.
// Put .mp4 files in /public/videos/ and set `src` to '/videos/<file name>.mp4'.
// Leave `src` empty to show the placeholder photo instead.
// ---------------------------------------------------------------------------
type Category = 'real-estate' | 'construction' | 'builders' | 'events';

type WorkItem = {
  id: string;
  title: string;
  category: Category;
  src?: string; // e.g. '/videos/beechwood-reel.mp4'
  poster: string; // still image shown before the video loads
};

const HORIZONTAL: WorkItem[] = [
  { id: 'h1', title: 'Cinematic Listing Film', category: 'real-estate', src: '/videos/real-estate-film.mp4', poster: '/videos/real-estate-film.jpg' },
  { id: 'h2', title: 'Builder Showcase', category: 'builders', src: '/videos/builders-film.mp4', poster: '/videos/builders-film.jpg' },
  { id: 'h3', title: 'Construction Film', category: 'construction', src: '/videos/construction-film.mp4', poster: '/videos/construction-film.jpg' },
];

const VERTICAL: WorkItem[] = [
  { id: 'v1', title: 'Horseshoe', category: 'real-estate', src: '/videos/real-estate-horseshoe.mp4', poster: '/videos/real-estate-horseshoe.jpg' },
  { id: 'v2', title: 'Meadow Lane', category: 'real-estate', src: '/videos/real-estate-meadow-lane.mp4', poster: '/videos/real-estate-meadow-lane.jpg' },
  { id: 'v3', title: 'Luxury Listing Tour', category: 'real-estate', src: '/videos/real-estate-reel-3.mp4', poster: '/videos/real-estate-reel-3.jpg' },
  { id: 'v4', title: 'Estate Listing Reel', category: 'real-estate', src: '/videos/real-estate-reel-4.mp4', poster: '/videos/real-estate-reel-4.jpg' },
  { id: 'v5', title: 'Tree Project', category: 'construction', src: '/videos/construction-tree.mp4', poster: '/videos/construction-tree.jpg' },
  { id: 'v6', title: 'Pier 60', category: 'construction', src: '/videos/construction-pier-60.mp4', poster: '/videos/construction-pier-60.jpg' },
  { id: 'v7', title: 'Woodside Storm Install', category: 'construction', src: '/videos/construction-woodside-storm-install.mp4', poster: '/videos/construction-woodside-storm-install.jpg' },
  { id: 'v8', title: 'Brookville Pour', category: 'construction', src: '/videos/construction-brookville-pour.mp4', poster: '/videos/construction-brookville-pour.jpg' },
  { id: 'v9', title: 'Rockwell', category: 'builders', src: '/videos/builders-rockwell.mp4', poster: '/videos/builders-rockwell.jpg' },
  { id: 'v10', title: 'Bryant Demo', category: 'builders', src: '/videos/builders-bryant-demo.mp4', poster: '/videos/builders-bryant-demo.jpg' },
  { id: 'v11', title: 'Lloyd Harbor', category: 'builders', src: '/videos/builders-lloyd-harbor.mp4', poster: '/videos/builders-lloyd-harbor.jpg' },
  { id: 'v12', title: 'Asharoken', category: 'builders', src: '/videos/builders-asharoken.mp4', poster: '/videos/builders-asharoken.jpg' },
  { id: 'v13', title: 'Wedding Teaser', category: 'events', src: '/videos/events-wedding.mp4', poster: '/videos/events-wedding.jpg' },
  { id: 'v14', title: 'Maidstone', category: 'events', src: '/videos/events-maidstone.mp4', poster: '/videos/events-maidstone.jpg' },
  { id: 'v15', title: 'Team Day', category: 'events', src: '/videos/events-team-day.mp4', poster: '/videos/events-team-day.jpg' },
  { id: 'v16', title: 'Ferrari', category: 'events', src: '/videos/events-ferrari.mp4', poster: '/videos/events-ferrari.jpg' },
];

const CATEGORY_LABELS: Record<Category, string> = {
  'real-estate': 'Real Estate',
  construction: 'Construction',
  builders: 'Builders',
  events: 'Events',
};

const TABS = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'real-estate', label: 'Real Estate', icon: Home },
  { id: 'construction', label: 'Construction', icon: HardHat },
  { id: 'builders', label: 'Builders', icon: Ruler },
  { id: 'events', label: 'Events', icon: PartyPopper },
];

// ---------------------------------------------------------------------------
// Video tile: autoplays muted while on screen, tap to unmute, expand to watch
// ---------------------------------------------------------------------------
const VideoTile: React.FC<{
  item: WorkItem;
  orientation: 'vertical' | 'horizontal';
  unmuted: boolean;
  onToggleSound: () => void;
  onExpand: () => void;
  big?: boolean;
}> = ({ item, orientation, unmuted, onToggleSound, onExpand, big }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = Boolean(item.src);

  // Play only while visible on screen (saves data + battery)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, [hasVideo]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = !unmuted;
  }, [unmuted]);

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-3xl border bg-black cursor-pointer transition-colors duration-500 ${
        unmuted ? 'border-prime-500/60' : 'border-white/10 hover:border-prime-500/40'
      } ${orientation === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'}`}
      onClick={hasVideo ? onToggleSound : onExpand}
    >
      {hasVideo ? (
        <video
          ref={videoRef}
          src={item.src}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
        />
      ) : (
        // Placeholder: slow "Ken Burns" drift on a still photo
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1.05, 1.18, 1.05], x: ['0%', '-3%', '0%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Photo src={item.poster} alt={item.title} className="w-full h-full object-cover" />
        </motion.div>
      )}

      {/* Shading */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/40 pointer-events-none" />
      {unmuted && <BorderBeam strong />}

      {/* Top row */}
      <div className="absolute top-0 inset-x-0 p-4 flex items-start justify-between">
        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-prime-200 bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-3 py-1">
          {CATEGORY_LABELS[item.category]}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onExpand();
          }}
          aria-label="Watch full screen"
          className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-prime-500 transition-all"
        >
          <Maximize2 size={15} />
        </button>
      </div>

      {/* Placeholder play badge */}
      {!hasVideo && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-prime-500/80 transition-all duration-300">
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </div>
        </div>
      )}

      {/* Bottom row */}
      <div className="absolute bottom-0 inset-x-0 p-4 md:p-5">
        <h3 className={`font-bold text-white leading-tight mb-2 ${big ? 'text-2xl md:text-4xl' : 'text-base md:text-lg'}`}>
          {item.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-300">
          {hasVideo ? (
            <>
              {unmuted ? <Volume2 size={14} className="text-prime-400" /> : <VolumeX size={14} />}
              <span>{unmuted ? 'Sound on · tap to mute' : 'Tap to unmute'}</span>
            </>
          ) : (
            <span className="text-gray-400">Video coming soon</span>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Full-screen viewer
// ---------------------------------------------------------------------------
const Lightbox: React.FC<{ item: WorkItem | null; orientation: 'vertical' | 'horizontal'; onClose: () => void }> = ({
  item,
  orientation,
  onClose,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 md:top-8 md:right-8 text-white/60 hover:text-white transition-colors"
          >
            <X size={32} />
          </button>
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl ${
              orientation === 'vertical' ? 'h-[85vh] aspect-[9/16] max-w-full' : 'w-full max-w-6xl aspect-video'
            }`}
          >
            {item.src ? (
              <video src={item.src} poster={item.poster} controls autoPlay playsInline className="w-full h-full object-contain bg-black" />
            ) : (
              <div className="relative w-full h-full">
                <Photo src={item.poster} alt={item.title} className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <h3 className="text-3xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-300">Video coming soon</p>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export const OurWork: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<{ item: WorkItem; orientation: 'vertical' | 'horizontal' } | null>(null);

  const visible = filter === 'all' ? VERTICAL : VERTICAL.filter((v) => v.category === filter);
  const toggleSound = (id: string) => setUnmutedId((cur) => (cur === id ? null : id));
  const expand = (item: WorkItem, orientation: 'vertical' | 'horizontal') => {
    setUnmutedId(null);
    setExpanded({ item, orientation });
  };

  const tabsWithCounts = TABS.map((t) => ({
    ...t,
    label: `${t.label} ${t.id === 'all' ? VERTICAL.length : VERTICAL.filter((v) => v.category === t.id).length}`,
  }));

  return (
    <div className="w-full pb-8">
      <PageHero
        photo={unsplash('1600585154340-be6161a56a0c', 2500)}
        photoAlt="Luxury home"
        pill="Portfolio"
        title={
          <>
            Our <span className="text-gradient-gold">Work.</span>
          </>
        }
        subtitle="A growing library of listing reels, construction stories, builder showcases and events. Tap any video to unmute and hear the cut the way your audience would."
        tall={false}
      >
        <GhostButton onClick={() => document.getElementById('films')?.scrollIntoView({ behavior: 'smooth' })}>
          Watch the Films
        </GhostButton>
        <ShineButton onClick={() => document.getElementById('reels')?.scrollIntoView({ behavior: 'smooth' })}>
          Browse Reels
        </ShineButton>
      </PageHero>

      {/* ---------------- Horizontal films ---------------- */}
      <section id="films" className="relative max-w-7xl mx-auto px-6 py-24 scroll-mt-24">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-prime-600/10 blur-[140px] rounded-full -z-10 pointer-events-none" />
        <SectionHeading eyebrow="Featured Films" title={<>Cinematic <span className="text-gradient-gold">storytelling.</span></>} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HORIZONTAL.map((item, i) => (
            <Reveal
              key={item.id}
              from={i === 0 ? 'scale' : i === 1 ? 'left' : 'right'}
              className={i === 0 ? 'md:col-span-2' : ''}
            >
              <VideoTile
                item={item}
                orientation="horizontal"
                big={i === 0}
                unmuted={unmutedId === item.id}
                onToggleSound={() => toggleSound(item.id)}
                onExpand={() => expand(item, 'horizontal')}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Vertical reels with filters ---------------- */}
      <section id="reels" className="max-w-7xl mx-auto px-6 pb-28 scroll-mt-24">
        <SectionHeading
          eyebrow="Social-First Reels"
          title="Built for the scroll."
          subtitle="Filter by industry to see the work that fits your business."
        />

        <PillTabs tabs={tabsWithCounts} active={filter} onChange={setFilter} layoutId="workTab" />

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 8) * 0.05 }}
              >
                <VideoTile
                  item={item}
                  orientation="vertical"
                  unmuted={unmutedId === item.id}
                  onToggleSound={() => toggleSound(item.id)}
                  onExpand={() => expand(item, 'vertical')}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <PhotoBanner
        photo={unsplash('1600047509807-ba8f99d2cdde', 2200)}
        title={<>Like what you <span className="text-gradient-gold">see?</span></>}
        text="Let's create content like this for your listings, projects and brand."
      >
        <ShineButton onClick={() => openCalPopup('Interested in: content like the Our Work page')}>Book a Call</ShineButton>
      </PhotoBanner>

      <Lightbox item={expanded?.item ?? null} orientation={expanded?.orientation ?? 'vertical'} onClose={() => setExpanded(null)} />
    </div>
  );
};
