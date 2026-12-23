import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ImageReveal, Reveal, StaggerContainer, StaggerItem, TextReveal } from './Reveal';

export default function Services() {
  return (
    <section id="services" className="bg-[#F5F3EF] py-16 sm:py-20 md:py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10 md:pb-16 border-b border-[#D9D5CE]">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-4">04 — Services</p>
            </Reveal>
            <h2 className="font-editorial text-[clamp(2.5rem,5vw,4.4rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#20201D]">
              <TextReveal
                lines={[
                  'From first thought',
                  <span key="s2" className="italic">
                    to final form.
                  </span>,
                ]}
                delay={0.08}
              />
            </h2>
            <Reveal delay={0.14}>
              <p className="mt-5 text-sm md:text-[0.95rem] leading-[1.8] text-[#77746E]">
                Our practice moves across architecture, interiors and spatial experiences, bringing
                each element together through a unified design language.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <Link
              to="/services"
              className="link-underline text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]"
            >
              The Practice
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="divide-y divide-[#D9D5CE]">
          {SERVICES.map((service, idx) => {
            const imageLeft = idx % 2 === 1;
            return (
              <div
                key={service.id}
                className="group grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${imageLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                  <Reveal>
                    <p className="text-xs tracking-[0.22em] text-[#A18C73] mb-4">
                      {service.number}
                    </p>
                    <h3 className="font-editorial text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.08] text-[#20201D]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[#77746E]">
                      {service.subtitle}
                    </p>
                    <p className="mt-6 max-w-lg text-[0.95rem] leading-[1.75] text-[#77746E]">
                      {service.summary}
                    </p>
                    <StaggerContainer
                      stagger={0.06}
                      delay={0.08}
                      className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-[#D9D5CE] pt-6"
                    >
                      {service.deliverables.slice(0, 4).map((item) => (
                        <StaggerItem key={item} y={10}>
                          <span className="text-xs text-[#20201D]/80 flex items-center gap-2.5">
                            <span className="h-1 w-1 rounded-full bg-[#A18C73] shrink-0" />
                            {item}
                          </span>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                    <div className="mt-8">
                      <Link
                        to={`/services#${service.id}`}
                        className="link-underline text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]"
                      >
                        Read Discipline
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </Reveal>
                </div>

                <div className={`lg:col-span-6 ${imageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ImageReveal delay={0.08}>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE7E1]">
                      <img
                        src={service.image.src}
                        alt={service.image.alt}
                        loading="lazy"
                        className="h-full w-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                  </ImageReveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
