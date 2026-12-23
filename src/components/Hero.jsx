import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { EDITORIAL_EASE, TextReveal } from './Reveal';

export default function Hero() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnableParallax(false);
      return;
    }
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const update = () => setEnableParallax(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, [prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU-only parallax on desktop fine-pointer screens only (prevents mobile Chrome jitter)
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.3]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#171715] text-[#F4F1EA]"
    >
      {/* Background photograph: smooth entry reveal + desktop-only scroll parallax */}
      <motion.div
        style={enableParallax ? { y: imageY } : undefined}
        className="absolute inset-0"
      >
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
          className="h-full w-full"
        >
          <img
            src={IMAGES.hero.src}
            alt={IMAGES.hero.alt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[70%_45%] md:object-center"
          />
        </motion.div>
      </motion.div>

      {/* Controlled dark editorial scrim — darker on the left for typography, preserving warm villa glow on the right */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(23,23,21,0.8) 0%, rgba(23,23,21,0.48) 44%, rgba(23,23,21,0.14) 76%, rgba(23,23,21,0.28) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(23,23,21,0.45) 0%, rgba(23,23,21,0) 28%, rgba(23,23,21,0.18) 65%, rgba(23,23,21,0.78) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        style={enableParallax ? { y: contentY, opacity: contentOpacity } : undefined}
        className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-5 pb-10 pt-24 sm:px-6 md:px-10 md:pb-20 md:pt-32 lg:px-14"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EDITORIAL_EASE }}
            className="eyebrow text-[#F4F1EA]/80 mb-4 md:mb-6"
          >
            Architecture · Interiors · Spaces
          </motion.p>

          <h1 className="font-editorial text-[clamp(2.55rem,8vw,6.8rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#F4F1EA]">
            <TextReveal
              inView={false}
              delay={0.28}
              stagger={0.14}
              duration={1.05}
              lines={[
                'Space, proportion,',
                <span key="l2" className="italic font-normal text-[#F4F1EA]/95">
                  permanence.
                </span>,
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58, ease: EDITORIAL_EASE }}
            className="mt-5 md:mt-8 max-w-lg text-[0.9rem] sm:text-[0.95rem] md:text-base leading-relaxed text-[#F4F1EA]/85 font-light"
          >
            An exploration of architecture through material, light and the relationship between form
            and space.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.72, ease: EDITORIAL_EASE }}
            className="mt-7 md:mt-10 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#F4F1EA] px-6 py-3.5 md:px-7 md:py-4 text-[11px] uppercase tracking-[0.2em] font-medium text-[#171715] transition-colors duration-400 hover:bg-[#A18C73] hover:text-[#F4F1EA] cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Bottom row: animated scroll indicator + quiet metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.95, ease: EDITORIAL_EASE }}
          className="mt-10 md:mt-16 flex items-end justify-between border-t border-[#F4F1EA]/15 pt-5 md:pt-6"
        >
          <p className="hidden sm:block text-[11px] uppercase tracking-[0.2em] text-[#F4F1EA]/60">
            Residential · Commercial · Cultural · Hospitality
          </p>
          <button
            type="button"
            onClick={() => document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#F4F1EA]/75 hover:text-[#F4F1EA] transition-colors cursor-pointer"
            aria-label="Scroll to studio introduction"
          >
            Scroll
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
