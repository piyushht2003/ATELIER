import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { ImageReveal, ParallaxImage, Reveal, TextReveal } from './Reveal';

export default function StudioSection() {
  return (
    <section className="bg-[#EAE7E1] py-16 sm:py-20 md:py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end mb-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-4">05 — Behind the Scenes</p>
            </Reveal>
            <h2 className="font-editorial text-[clamp(2.4rem,4.6vw,4.1rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#20201D]">
              <TextReveal
                delay={0.08}
                stagger={0.1}
                lines={[
                  'Thoughtfully designed.',
                  <span key="s2" className="italic">
                    Intentionally crafted.
                  </span>,
                ]}
              />
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={0.14}>
              <p className="text-sm leading-[1.75] text-[#77746E]">
                Every building begins physically — carved in plaster, joined in basswood, and tested
                against stone and timber samples gathered from European quarries and mills.
              </p>
              <Link
                to="/studio"
                className="link-underline mt-6 text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]"
              >
                Inside the Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10 items-start">
          <figure className="md:col-span-7">
            <ImageReveal>
              <ParallaxImage
                src={IMAGES.studioWorkshop.src}
                alt={IMAGES.studioWorkshop.alt}
                offset={22}
                className="aspect-[16/10] w-full bg-[#D9D5CE]"
              />
            </ImageReveal>
            <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[#D9D5CE] pt-3">
              <span className="font-editorial text-xl text-[#20201D]">The Model Workshop</span>
              <span className="text-xs text-[#77746E]">
                Scale studies in plaster, timber &amp; cast concrete
              </span>
            </figcaption>
          </figure>

          <figure className="md:col-span-5 md:mt-20">
            <ImageReveal delay={0.12}>
              <ParallaxImage
                src={IMAGES.studioArchive.src}
                alt={IMAGES.studioArchive.alt}
                offset={18}
                className="aspect-[4/3] w-full bg-[#D9D5CE]"
              />
            </ImageReveal>
            <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#D9D5CE] pt-3">
              <span className="font-editorial text-xl text-[#20201D]">The Material Archives</span>
              <span className="text-xs text-[#77746E]">
                Curated stone slabs, timber boards &amp; monographs
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
