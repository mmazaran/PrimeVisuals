// Shared design + animation building blocks (same look as the Realtor Bookings page).
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { openCalPopup } from './cal';

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};

// ---------------------------------------------------------------------------
// Photos (Unsplash) with automatic fallback if one fails to load
// ---------------------------------------------------------------------------
export const unsplash = (id: string, w = 1600) =>
    `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const FALLBACK_IMG = unsplash('1600585154340-be6161a56a0c');

export const Photo: React.FC<{ src: string; alt: string; className?: string; eager?: boolean }> = ({
    src,
    alt,
    className,
    eager,
}) => (
    <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className={className}
        onError={(e) => {
            const el = e.currentTarget;
            if (el.src !== FALLBACK_IMG) el.src = FALLBACK_IMG;
        }}
    />
);

// Photo that slowly zooms on hover (wrap parent with `group`)
export const ZoomPhoto: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className = '' }) => (
    <Photo
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 ${className}`}
    />
);

// ---------------------------------------------------------------------------
// Scroll reveal wrappers
// ---------------------------------------------------------------------------
type RevealProps = {
    children: React.ReactNode;
    className?: string;
    from?: 'up' | 'left' | 'right' | 'scale';
    delay?: number;
    amount?: number;
};

export const Reveal: React.FC<RevealProps> = ({ children, className, from = 'up', delay = 0, amount = 0.25 }) => {
    const initial =
        from === 'left'
            ? { opacity: 0, x: -40 }
            : from === 'right'
            ? { opacity: 0, x: 40 }
            : from === 'scale'
            ? { opacity: 0, scale: 0.96 }
            : { opacity: 0, y: 30 };
    return (
        <motion.div
            initial={initial}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount }}
            transition={{ duration: 0.8, ease: EASE, delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Children animate in one after another. Use <StaggerItem> for each child.
export const StaggerGroup: React.FC<{ children: React.ReactNode; className?: string; as?: 'div' | 'ul' }> = ({
    children,
    className,
    as = 'div',
}) => {
    const Comp = as === 'ul' ? motion.ul : motion.div;
    return (
        <Comp initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger} className={className}>
            {children}
        </Comp>
    );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string; as?: 'div' | 'li' }> = ({
    children,
    className,
    as = 'div',
}) => {
    const Comp = as === 'li' ? motion.li : motion.div;
    return (
        <Comp variants={fadeUp} className={className}>
            {children}
        </Comp>
    );
};

// ---------------------------------------------------------------------------
// Headings
// ---------------------------------------------------------------------------
export const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="text-prime-400 text-sm font-bold uppercase tracking-[0.25em] mb-4">{children}</p>
);

export const SectionHeading: React.FC<{
    eyebrow?: string;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    align?: 'center' | 'left';
    className?: string;
}> = ({ eyebrow, title, subtitle, align = 'center', className = '' }) => (
    <Reveal className={`${align === 'center' ? 'text-center mx-auto' : 'text-left'} max-w-3xl mb-14 ${className}`}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">{title}</h2>
        {subtitle && <p className="text-gray-400 text-lg mt-5 leading-relaxed">{subtitle}</p>}
    </Reveal>
);

export const Pill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm mb-6">
        <Sparkles size={14} className="text-prime-400" />
        <span className="text-xs font-medium text-prime-200 uppercase tracking-wider">{children}</span>
    </div>
);

// ---------------------------------------------------------------------------
// Cards
// ---------------------------------------------------------------------------
// Animated light line sweeping across the top edge of a card
export const BorderBeam: React.FC<{ strong?: boolean }> = ({ strong }) => (
    <div className="absolute inset-0 pointer-events-none">
        <div
            className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent ${
                strong ? 'via-prime-400/70' : 'via-prime-400/50'
            } to-transparent translate-x-[-100%] animate-[beam_3s_infinite]`}
        />
    </div>
);

export const GlassCard: React.FC<{ children: React.ReactNode; className?: string; highlight?: boolean; beam?: boolean }> = ({
    children,
    className = '',
    highlight,
    beam = true,
}) => (
    <div
        className={`relative glass-panel rounded-3xl border overflow-hidden ${
            highlight ? 'border-prime-500/30' : 'border-white/10'
        } ${className}`}
    >
        {beam && <BorderBeam strong={highlight} />}
        {children}
    </div>
);

// ---------------------------------------------------------------------------
// Buttons
// ---------------------------------------------------------------------------
export const ShineButton: React.FC<{
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'light' | 'gold';
    className?: string;
}> = ({ children, onClick, variant = 'light', className = '' }) => (
    <button
        onClick={onClick}
        className={`group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold overflow-hidden transition-all hover:scale-[1.03] active:scale-[0.98] ${
            variant === 'gold'
                ? 'bg-prime-500 text-white shadow-lg shadow-prime-500/30 hover:bg-prime-400'
                : 'bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.15)]'
        } ${className}`}
    >
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        <span className="relative inline-flex items-center gap-2">{children}</span>
        <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </button>
);

export const BookCallButton: React.FC<{ label?: string; notes?: string; variant?: 'light' | 'gold' }> = ({
    label = 'Book a Strategy Call',
    notes,
    variant = 'light',
}) => (
    <ShineButton onClick={() => openCalPopup(notes)} variant={variant}>
        {label}
    </ShineButton>
);

export const GhostButton: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
    <button
        onClick={onClick}
        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
    >
        {children}
    </button>
);

// ---------------------------------------------------------------------------
// Full-bleed photo hero with parallax (top of each page)
// ---------------------------------------------------------------------------
export const PageHero: React.FC<{
    photo: string;
    photoAlt: string;
    pill: string;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    children?: React.ReactNode; // buttons
    after?: React.ReactNode; // content under the buttons (e.g. stats)
    align?: 'left' | 'center';
    tall?: boolean;
}> = ({ photo, photoAlt, pill, title, subtitle, children, after, align = 'left', tall = true }) => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
    const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
    const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const centered = align === 'center';

    return (
        <section
            ref={ref}
            className={`relative w-full overflow-hidden ${tall ? 'min-h-[92vh]' : 'min-h-[75vh]'} flex items-center`}
        >
            <motion.div style={{ y, scale }} className="absolute inset-0">
                <Photo src={photo} alt={photoAlt} eager className="w-full h-full object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#030303]" />
            {!centered && <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />}

            <motion.div
                style={{ opacity: fade }}
                className={`relative z-10 w-full max-w-7xl mx-auto px-6 pt-36 pb-24 ${centered ? 'text-center' : ''}`}
            >
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={stagger}
                    className={centered ? 'max-w-4xl mx-auto flex flex-col items-center' : 'max-w-3xl'}
                >
                    <motion.div variants={fadeUp}>
                        <Pill>{pill}</Pill>
                    </motion.div>
                    <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
                        {title}
                    </motion.h1>
                    {subtitle && (
                        <motion.p
                            variants={fadeUp}
                            className={`text-lg md:text-xl text-gray-300 font-light mb-10 ${centered ? 'max-w-2xl' : 'max-w-xl'}`}
                        >
                            {subtitle}
                        </motion.p>
                    )}
                    {children && (
                        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                            {children}
                        </motion.div>
                    )}
                </motion.div>
                {after && (
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: EASE }}>
                        {after}
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
};

// ---------------------------------------------------------------------------
// Photo banner call-to-action (bottom of pages)
// ---------------------------------------------------------------------------
export const PhotoBanner: React.FC<{ photo: string; title: React.ReactNode; text: React.ReactNode; children: React.ReactNode }> = ({
    photo,
    title,
    text,
    children,
}) => (
    <section className="w-full px-6 pb-24">
        <Reveal from="scale" className="relative max-w-7xl mx-auto rounded-[2rem] overflow-hidden">
            <Photo src={photo} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
            <div className="relative p-10 md:p-16 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{title}</h2>
                <p className="text-gray-300 text-lg mb-8">{text}</p>
                <div className="flex flex-col sm:flex-row gap-4">{children}</div>
            </div>
        </Reveal>
    </section>
);

// ---------------------------------------------------------------------------
// Animated pill tabs (same as the Realtor page services tabs)
// ---------------------------------------------------------------------------
export const PillTabs: React.FC<{
    tabs: { id: string; label: string; icon?: React.ElementType }[];
    active: string;
    onChange: (id: string) => void;
    layoutId: string;
}> = ({ tabs, active, onChange, layoutId }) => (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
        {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = t.id === active;
            return (
                <button
                    key={t.id}
                    onClick={() => onChange(t.id)}
                    className={`relative flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                        isActive ? 'text-black' : 'text-gray-300 hover:text-white bg-white/5 border border-white/10'
                    }`}
                >
                    {isActive && (
                        <motion.span
                            layoutId={layoutId}
                            className="absolute inset-0 rounded-full bg-white"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                    )}
                    {Icon && <Icon size={16} className="relative" />}
                    <span className="relative">{t.label}</span>
                </button>
            );
        })}
    </div>
);
