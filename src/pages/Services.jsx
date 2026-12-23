import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { SERVICES, PROCESS_STEPS } from '../data/services';
import { Reveal, ImageReveal } from '../components/Reveal';

export default function ServicesPage() {
  return (
    <PageTransition>
      <main className="bg-[#F5F3EF] pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-14">
          <div className="max-w-4xl border-b border-[#D9D5CE] pb-14">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-5">Disciplines &amp; Capabilities</p>
              <h1 className="font-editorial text-[clamp(3rem,6.4vw,5.6rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#20201D]">
                Services
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[#77746E]">
                Our work spans the full architectural spectrum — from initial site strategy and
                primary structural form to interior architecture, bespoke millwork, and curated
                material palettes.
              </p>
            </Reveal>
          </div>

          {/* Distinct service chapters */}
          <div className="divide-y divide-[#D9D5CE]">
            {SERVICES.map((service, idx) => (
              <section
                key={service.id}
                id={service.id}
                className="scroll-mt-24 py-20 md:py-28 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start"
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                  <Reveal>
                    <p className="text-xs tracking-[0.22em] text-[#A18C73] mb-4">
                      {service.number} — Discipline
                    </p>
                    <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.06] text-[#20201D]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[#77746E]">
                      {service.subtitle}
                    </p>
                    <p className="mt-7 text-[0.95rem] leading-[1.8] text-[#77746E]">
                      {service.summary}
                    </p>
                    <p className="mt-4 text-[0.95rem] leading-[1.8] text-[#77746E]">
                      {service.description}
                    </p>
                    <div className="mt-8 border-t border-[#D9D5CE] pt-6">
                      <p className="eyebrow text-[#77746E] mb-4">Key Deliverables</p>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="text-sm text-[#20201D]/85 flex items-center gap-3"
                          >
                            <span className="h-[1px] w-4 bg-[#A18C73] shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>

                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ImageReveal delay={0.1}>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE7E1]">
                      <img
                        src={service.image.src}
                        alt={service.image.alt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </ImageReveal>
                </div>
              </section>
            ))}
          </div>

          {/* Design Process */}
          <section className="mt-8 bg-[#171715] text-[#F4F1EA] p-8 sm:p-12 md:p-16">
            <Reveal>
              <p className="eyebrow text-[#A18C73] mb-4">How We Work</p>
              <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.6rem)] font-light">
                The Design Process
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#2E2D29] pt-10">
              {PROCESS_STEPS.map((item, i) => (
                <Reveal key={item.step} delay={i * 0.08}>
                  <span className="text-xs tracking-[0.22em] text-[#A18C73]">{item.step}</span>
                  <h3 className="mt-3 font-editorial text-2xl font-light text-[#F4F1EA]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#A9A59C]">{item.body}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Enquiry CTA */}
          <div className="mt-20 flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-t border-[#D9D5CE] pt-12">
            <div>
              <h2 className="font-editorial text-3xl md:text-4xl font-light text-[#20201D]">
                Begin a Project Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#77746E]">
                Tell us about your site, architectural ambition, and schedule.
              </p>
            </div>
            <Link
              to="/#contact"
              className="group inline-flex items-center gap-3 bg-[#20201D] px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-medium text-[#F5F3EF] hover:bg-[#A18C73] transition-colors self-start md:self-auto"
            >
              Start a Conversation
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
