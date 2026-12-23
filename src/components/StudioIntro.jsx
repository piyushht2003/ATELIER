import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { AnimatedCounter, ImageReveal, ParallaxImage, Reveal, TextReveal } from './Reveal';

export default function StudioIntro() {
  return (
    <section id="studio" className="bg-[#F5F3EF] py-16 sm:py-20 md:py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left editorial copy */}
          <div className="lg:col-span-5 lg:pr-8 lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-6">01 — Our Approach · Est. 2020</p>
            </Reveal>
            <h2 className="font-editorial text-[clamp(2.25rem,4vw,3.75rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#20201D]">
              <TextReveal
                delay={0.08}
                stagger={0.1}
                lines={[
                  'Designing beyond',
                  <span key="l2" className="italic">
                    the visible.
                  </span>,
                ]}
              />
            </h2>

            <Reveal delay={0.16}>
              <p className="mt-8 text-[0.95rem] leading-[1.8] text-[#77746E]">
                We approach architecture as an experience rather than an object. Every proportion,
                material and opening is considered in relation to the life that unfolds within it.
              </p>
              <p className="mt-5 text-[0.95rem] leading-[1.8] text-[#77746E]">
                Working from Zurich and Copenhagen, our studio collaborates across residential,
                cultural, commercial and hospitality commissions—guiding each project from early
                site observation through construction detailing.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 pt-8 border-t border-[#D9D5CE] flex flex-wrap items-center justify-between gap-6">
                <Link
                  to="/studio"
                  className="link-underline text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]"
                >
                  Discover
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="text-xs text-[#77746E]">Zurich · Copenhagen</span>
              </div>
            </Reveal>
          </div>

          {/* Right asymmetric editorial imagery with subtle parallax */}
          <div className="lg:col-span-7 space-y-8 md:space-y-10">
            <figure>
              <ImageReveal>
                <ParallaxImage
                  src={IMAGES.studioExterior.src}
                  alt={IMAGES.studioExterior.alt}
                  offset={24}
                  className="aspect-[16/10] w-full bg-[#EAE7E1]"
                />
              </ImageReveal>
              <figcaption className="mt-3 text-xs text-[#77746E] tracking-wide">
                ATELIER Headquarters — Historic brickwork meeting contemporary concrete &amp; glass
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-end">
              <div className="sm:col-span-8">
                <figure>
                  <ImageReveal delay={0.12}>
                    <ParallaxImage
                      src={IMAGES.studioDesignRoom.src}
                      alt={IMAGES.studioDesignRoom.alt}
                      offset={18}
                      className="aspect-[16/10] w-full bg-[#EAE7E1]"
                    />
                  </ImageReveal>
                  <figcaption className="mt-3 text-xs text-[#77746E] tracking-wide">
                    Principal Design Room — Double-height studio library &amp; review tables
                  </figcaption>
                </figure>
              </div>
              <div className="sm:col-span-4 pb-0 sm:pb-6">
                <Reveal delay={0.18}>
                  <div className="border-t border-[#D9D5CE] pt-5 grid grid-cols-2 gap-6 sm:block sm:space-y-4">
                    <div>
                      <p className="font-editorial text-4xl font-light text-[#20201D] tabular-nums">
                        <AnimatedCounter value={14} suffix="+" />
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#77746E]">
                        Years in Practice
                      </p>
                    </div>
                    <div>
                      <p className="font-editorial text-4xl font-light text-[#20201D] tabular-nums">
                        <AnimatedCounter value={4} padZero />
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#77746E]">
                        Core Disciplines
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
