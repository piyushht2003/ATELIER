import { IMAGES } from '../data/images';
import {
  ImageReveal,
  ParallaxImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from './Reveal';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Form',
    body: 'Architecture shaped by proportion, geometry and purpose — where every cantilever, aperture, and threshold earns its place.',
  },
  {
    number: '02',
    title: 'Material',
    body: 'An appreciation for natural materials, textures and craftsmanship that develop depth, warmth, and patina across decades.',
  },
  {
    number: '03',
    title: 'Experience',
    body: 'Spaces designed around human interaction, comfort and emotion, quietly orchestrating silence, shadow, and daylight.',
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-[#171715] text-[#F4F1EA] py-16 sm:py-20 md:py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-[#A18C73] mb-6">03 — Philosophy</p>
            </Reveal>
            <h2 className="font-editorial text-[clamp(2.6rem,5.4vw,4.9rem)] font-light leading-[1.0] tracking-[-0.02em]">
              <TextReveal
                delay={0.08}
                stagger={0.12}
                lines={[
                  'Less, but',
                  <span key="p2" className="italic text-[#F4F1EA]/90">
                    with intention.
                  </span>,
                ]}
              />
            </h2>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-sm md:text-[0.95rem] leading-[1.8] text-[#A9A59C]">
                We believe meaningful architecture comes from clarity. A balance of light, texture,
                proportion and purpose creates spaces that feel natural, timeless and deeply human.
              </p>
            </Reveal>

            <StaggerContainer stagger={0.12} delay={0.15} className="mt-10 md:mt-16 border-t border-[#2E2D29]">
              {PRINCIPLES.map((item) => (
                <StaggerItem key={item.number}>
                  <div className="group grid grid-cols-1 gap-3 border-b border-[#2E2D29] py-6 md:py-8 sm:grid-cols-12 sm:items-baseline transition-colors duration-400 hover:border-[#A18C73]/50">
                    <div className="flex items-baseline gap-4 sm:contents">
                      <span className="sm:col-span-2 text-xs tracking-[0.22em] text-[#A18C73]">
                        {item.number}
                      </span>
                      <h3 className="sm:col-span-3 font-editorial text-2xl sm:text-3xl font-light text-[#F4F1EA] transition-transform duration-400 group-hover:translate-x-1">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm leading-[1.75] text-[#A9A59C]">
                      {item.body}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <figure>
              <ImageReveal>
                <ParallaxImage
                  src={IMAGES.philosophyForm.src}
                  alt={IMAGES.philosophyForm.alt}
                  offset={26}
                  className="aspect-[16/10] w-full bg-[#21211E]"
                />
              </ImageReveal>
              <figcaption className="mt-3 text-xs text-[#A9A59C] tracking-wide">
                Form &amp; Materiality — Board-formed concrete, travertine, and dark timber
              </figcaption>
            </figure>

            <figure className="lg:pl-10">
              <ImageReveal delay={0.14}>
                <ParallaxImage
                  src={IMAGES.philosophyNature.src}
                  alt={IMAGES.philosophyNature.alt}
                  offset={20}
                  className="aspect-[16/10] w-full bg-[#21211E]"
                />
              </ImageReveal>
              <figcaption className="mt-3 text-xs text-[#A9A59C] tracking-wide">
                Nature &amp; Light — Internal courtyard atrium with pine &amp; still water basin
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
