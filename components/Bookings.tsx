import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
    ArrowRight,
    Camera,
    CheckCircle2,
    Clapperboard,
    LayoutGrid,
    Sparkles,
    CalendarCheck,
    Aperture,
    Send,
} from 'lucide-react';
import { openCalPopup } from '../lib/cal';

// ---------------------------------------------------------------------------
// Photos
// ---------------------------------------------------------------------------
const img = (id: string, w = 1600) =>
    `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

const FALLBACK_IMG = img('1600585154340-be6161a56a0c');

const PHOTOS = {
    hero: img('1600585154340-be6161a56a0c', 2500),
    signatureMain: img('1613490493576-7fde63acd811', 1400),
    signatureA: img('1600607687939-ce8a6c25118c', 900),
    signatureB: img('1600596542815-27b88e39e1d7', 900),
    photography: img('1600210492486-724fe5c67fb0', 1400),
    videography: img('1512917774080-9991f1c4c750', 1400),
    digital: img('1600566753190-17f0baa2a6c3', 1400),
    cta: img('1600047509807-ba8f99d2cdde', 2200),
};

const Photo: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className }) => (
    <img
        src={src}
        alt={alt}
        loading="lazy"
        className={className}
        onError={(e) => {
            const el = e.currentTarget;
            if (el.src !== FALLBACK_IMG) el.src = FALLBACK_IMG;
        }}
    />
);

// ---------------------------------------------------------------------------
// Pricing data (2026 Q4)
// ---------------------------------------------------------------------------
const SIGNATURE = {
    name: 'Signature Preferred Partner Package',
    price: '$1,500',
    tagline: 'One property. One creative team. One complete marketing solution.',
    description:
        'Polished listing photography, digital presentation and custom social-first video, all in one production experience.',
    includes: [
        'Interior and exterior professional HDR photography',
        'Virtual staging',
        'Professional property floor plan',
        'One Instagram Reel (up to 60 seconds)',
        'Custom animated captions, typography and design',
        'Cinematic transitions, color grading and music',
        'Creative direction, editing and final digital delivery',
    ],
    scope:
        'Standard scope: up to 25 HDR photos, 2 virtually staged images and a floor plan for properties up to 3,000 sq. ft. Larger properties and additional deliverables are quoted separately.',
};

type PriceItem = { name: string; price: string; note?: string };
type Category = {
    id: string;
    label: string;
    icon: React.ElementType;
    photo: string;
    blurb: string;
    items: PriceItem[];
};

const CATEGORIES: Category[] = [
    {
        id: 'photography',
        label: 'Photography',
        icon: Camera,
        photo: PHOTOS.photography,
        blurb: 'Bright, true-to-life HDR imagery that makes every room feel like home.',
        items: [
            { name: 'Interior & Exterior HDR', note: '15 photos', price: '$380' },
            { name: 'Interior & Exterior HDR', note: '20 photos', price: '$490' },
            { name: 'Interior & Exterior HDR', note: '25 photos', price: '$550' },
            { name: 'Interior & Exterior HDR', note: '35 photos', price: '$640' },
            { name: 'Premium Editorial Photography', note: '40 photos', price: '$1,275' },
            { name: 'Aerial Photography', price: '$595' },
            { name: 'Twilight Photography', price: '$380' },
        ],
    },
    {
        id: 'videography',
        label: 'Videography',
        icon: Clapperboard,
        photo: PHOTOS.videography,
        blurb: 'Cinematic stories and scroll-stopping reels built for buyers and social feeds.',
        items: [
            { name: 'Cinematic Property Video', note: '60–90 sec', price: '$1,060' },
            { name: 'Cinematic Property Video', note: '2–3 min', price: '$1,490' },
            { name: 'Instagram Reel', note: 'up to 60 sec', price: '$725' },
            { name: 'Luxury Hype Reel', price: '$1,275' },
            { name: 'Luxury Hype Reel + Drone', price: '$1,490' },
            { name: 'Premium Property Video Production', price: '$2,340' },
        ],
    },
    {
        id: 'digital',
        label: 'Floor Plans & Digital',
        icon: LayoutGrid,
        photo: PHOTOS.digital,
        blurb: 'Accurate floor plans and virtual staging that help buyers picture the possibilities.',
        items: [
            { name: 'Floor Plan', note: 'up to 3,000 sq. ft.', price: '$165' },
            { name: 'Floor Plan', note: '3,001–4,000 sq. ft.', price: '$230' },
            { name: 'Floor Plan', note: '4,001–5,000 sq. ft.', price: '$295' },
            { name: 'Floor Plan', note: '5,001–6,000 sq. ft.', price: '$355' },
            { name: 'Virtual Staging', note: 'per image', price: '$75' },
            { name: 'Virtual Staging Light', note: 'per image', price: '$42.50' },
            { name: 'Virtual Renovation – Interior', price: 'From $100' },
            { name: 'Virtual Renovation – Exterior', price: 'From $140' },
        ],
    },
];

const STEPS = [
    { icon: CalendarCheck, title: 'Book', text: 'Pick a package or services and choose a time that works for you.' },
    { icon: Aperture, title: 'We shoot', text: 'Our creative team captures the property with care and creative direction.' },
    { icon: Send, title: 'You list', text: 'Receive edited, ready-to-publish media for your listing and socials.' },
];

// ---------------------------------------------------------------------------
// Animation helpers
// ---------------------------------------------------------------------------
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};

const BookButton: React.FC<{ label?: string; notes?: string; variant?: 'light' | 'gold' }> = ({
    label = 'Book a Shoot',
    notes,
    variant = 'light',
}) => (
    <button
        onClick={() => openCalPopup(notes)}
        className={`group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold overflow-hidden transition-all hover:scale-[1.03] active:scale-[0.98] ${
            variant === 'gold'
                ? 'bg-prime-500 text-white shadow-lg shadow-prime-500/30 hover:bg-prime-400'
                : 'bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.15)]'
        }`}
    >
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        <span className="relative">{label}</span>
        <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </button>
);

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export const Bookings: React.FC = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
    const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
    const heroScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
    const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const [activeId, setActiveId] = useState(CATEGORIES[0].id);
    const active = CATEGORIES.find((c) => c.id === activeId)!;

    const scrollToPricing = () =>
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    return (
        <div className="w-full bg-[#030303] text-white">
            {/* ---------------- Hero ---------------- */}
            <section ref={heroRef} className="relative h-[92vh] min-h-[640px] w-full overflow-hidden">
                <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
                    <Photo src={PHOTOS.hero} alt="Luxury home exterior" className="w-full h-full object-cover" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#030303]" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

                <motion.div
                    style={{ opacity: heroFade }}
                    className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center"
                >
                    <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-3xl">
                        <motion.div
                            variants={fadeUp}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm mb-6"
                        >
                            <Sparkles size={14} className="text-prime-400" />
                            <span className="text-xs font-medium text-prime-200 uppercase tracking-wider">
                                Realtor Media · Long Island &amp; NYC
                            </span>
                        </motion.div>
                        <motion.h1
                            variants={fadeUp}
                            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
                        >
                            Listings that look as good <br className="hidden md:block" />
                            as they <span className="text-gradient-gold">live.</span>
                        </motion.h1>
                        <motion.p variants={fadeUp} className="text-lg md:text-xl text-gray-300 max-w-xl mb-10 font-light">
                            Photography, cinematic video, aerial media, floor plans and virtual staging. A streamlined
                            creative partner for elevated property marketing.
                        </motion.p>
                        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                            <BookButton />
                            <button
                                onClick={scrollToPricing}
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
                            >
                                View Pricing
                            </button>
                        </motion.div>
                    </motion.div>
                </motion.div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
                >
                    <div className="w-1 h-2 rounded-full bg-white/60" />
                </motion.div>
            </section>

            {/* ---------------- Signature package ---------------- */}
            <section id="pricing" className="relative max-w-7xl mx-auto px-6 py-28 scroll-mt-24">
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-prime-600/10 blur-[140px] rounded-full -z-10 pointer-events-none" />

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                    className="text-center mb-16"
                >
                    <p className="text-prime-400 text-sm font-bold uppercase tracking-[0.25em] mb-4">The All-In-One</p>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Our signature package</h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
                    {/* Photo collage */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-2 grid-rows-[1.4fr_1fr] gap-4 min-h-[480px]"
                    >
                        <div className="col-span-2 rounded-3xl overflow-hidden group">
                            <Photo
                                src={PHOTOS.signatureMain}
                                alt="Luxury property with pool"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                            />
                        </div>
                        <div className="rounded-3xl overflow-hidden group">
                            <Photo
                                src={PHOTOS.signatureA}
                                alt="Bright living room interior"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                            />
                        </div>
                        <div className="rounded-3xl overflow-hidden group">
                            <Photo
                                src={PHOTOS.signatureB}
                                alt="Modern home exterior"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                            />
                        </div>
                    </motion.div>

                    {/* Package card */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="relative glass-panel rounded-3xl border border-prime-500/30 p-8 md:p-10 overflow-hidden flex flex-col"
                    >
                        <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-prime-400/70 to-transparent translate-x-[-100%] animate-[beam_3s_infinite]" />
                        </div>
                        <span className="self-start bg-prime-500 text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase shadow-lg shadow-prime-500/30 mb-6">
                            Preferred Partner
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold mb-3">{SIGNATURE.name}</h3>
                        <p className="text-prime-200 font-medium mb-2">{SIGNATURE.tagline}</p>
                        <p className="text-gray-400 mb-8">{SIGNATURE.description}</p>

                        <div className="flex items-baseline gap-2 mb-8">
                            <span className="text-6xl font-bold text-gradient-gold">{SIGNATURE.price}</span>
                            <span className="text-gray-400 text-lg">/ listing</span>
                        </div>

                        <motion.ul
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            variants={stagger}
                            className="space-y-3 mb-8"
                        >
                            {SIGNATURE.includes.map((item) => (
                                <motion.li key={item} variants={fadeUp} className="flex items-start gap-3 text-gray-200">
                                    <CheckCircle2 size={20} className="text-prime-500 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </motion.li>
                            ))}
                        </motion.ul>

                        <p className="text-sm text-gray-500 border-t border-white/10 pt-6 mb-8">{SIGNATURE.scope}</p>

                        <div className="mt-auto">
                            <BookButton
                                label="Book the Signature Package"
                                notes={`Interested in: ${SIGNATURE.name} (${SIGNATURE.price} / listing)`}
                                variant="gold"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ---------------- Individual services ---------------- */}
            <section className="max-w-7xl mx-auto px-6 pb-28">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                    className="text-center mb-12"
                >
                    <p className="text-prime-400 text-sm font-bold uppercase tracking-[0.25em] mb-4">À La Carte</p>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Individual services</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Build exactly what your listing needs. Mix and match any service below.
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const isActive = cat.id === activeId;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setActiveId(cat.id)}
                                className={`relative flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                                    isActive ? 'text-black' : 'text-gray-300 hover:text-white bg-white/5 border border-white/10'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="activeTab"
                                        className="absolute inset-0 rounded-full bg-white"
                                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    />
                                )}
                                <Icon size={16} className="relative" />
                                <span className="relative">{cat.label}</span>
                            </button>
                        );
                    })}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={active.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 lg:grid-cols-5 gap-8"
                    >
                        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-[320px] group">
                            <Photo
                                src={active.photo}
                                alt={active.label}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            <div className="absolute bottom-0 p-8">
                                <h3 className="text-3xl font-bold mb-2">{active.label}</h3>
                                <p className="text-gray-300">{active.blurb}</p>
                            </div>
                        </div>

                        <div className="lg:col-span-3 glass-panel rounded-3xl border border-white/10 p-4 md:p-6">
                            <motion.ul initial="hidden" animate="show" variants={stagger} className="divide-y divide-white/5">
                                {active.items.map((item) => (
                                    <motion.li
                                        key={item.name + (item.note || '')}
                                        variants={fadeUp}
                                        className="group flex items-center justify-between gap-4 px-4 py-4 rounded-xl hover:bg-white/5 transition-colors"
                                    >
                                        <div>
                                            <p className="font-medium text-white">{item.name}</p>
                                            {item.note && <p className="text-sm text-gray-500">{item.note}</p>}
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-xl font-bold text-prime-300 whitespace-nowrap">{item.price}</span>
                                            <button
                                                onClick={() =>
                                                    openCalPopup(
                                                        `Interested in: ${item.name}${item.note ? ` (${item.note})` : ''} – ${item.price}`
                                                    )
                                                }
                                                className="hidden sm:inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gray-400 border border-white/10 rounded-full px-3 py-1.5 opacity-0 group-hover:opacity-100 hover:text-white hover:border-prime-500/50 transition-all"
                                            >
                                                Book <ArrowRight size={12} />
                                            </button>
                                        </div>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </section>

            {/* ---------------- How it works ---------------- */}
            <section className="max-w-7xl mx-auto px-6 pb-28">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={stagger}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {STEPS.map((step, i) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={step.title}
                                variants={fadeUp}
                                className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-prime-500/40 hover:-translate-y-1 transition-all"
                            >
                                <span className="absolute top-6 right-8 text-6xl font-bold text-white/5">0{i + 1}</span>
                                <div className="w-12 h-12 rounded-2xl bg-prime-500/15 border border-prime-500/30 flex items-center justify-center mb-6">
                                    <Icon className="text-prime-400" size={22} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                <p className="text-gray-400">{step.text}</p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </section>

            {/* ---------------- Final CTA ---------------- */}
            <section className="px-6 pb-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative max-w-7xl mx-auto rounded-[2rem] overflow-hidden"
                >
                    <Photo src={PHOTOS.cta} alt="Luxury home" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
                    <div className="relative p-10 md:p-16 max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                            Need something <span className="text-gradient-gold">custom?</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-8">
                            Custom packages and additional services are available upon request. Tell us about your
                            listing and we'll build the right production for it.
                        </p>
                        <BookButton label="Let's Talk" notes="Interested in: a custom package" />
                    </div>
                </motion.div>

                <div className="max-w-4xl mx-auto mt-10 text-center text-xs text-gray-500 space-y-2">
                    <p>All pricing is subject to final scope and property requirements.</p>
                    <p>
                        Social media reels featuring captions and graphics are intended for social platforms. Separate,
                        compliant edits may be required for brokerage listing websites.
                    </p>
                </div>
            </section>
        </div>
    );
};
