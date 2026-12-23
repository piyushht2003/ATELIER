import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { IMAGES } from '../data/images';
import { Reveal, ImageReveal } from '../components/Reveal';

const VALUES = [
  {
    number: '01',
    title: 'Longevity Over Trend',
    body: 'We design buildings meant to outlast aesthetic cycles—favouring calm geometry and natural aging over novelty.',
  },
  {
    number: '02',
    title: 'Material Honesty',
    body: 'Concrete remains concrete, travertine remains stone, and timber retains its grain. Detailing celebrates how things meet.',
  },
  {
    number: '03',
    title: 'Site Specificity',
    body: 'Light direction, wind, views, and local masonry craft guide every plan before a single form is drawn.',
  },
  {
    number: '04',
    title: 'Collaborative Craft',
    body: 'Architects, interior designers, model makers, and engineers work at shared tables from first sketch to handover.',
  },
];

const DISCIPLINE_LEADS = [
  { role: 'Architecture Practice', focus: 'Massing, structure, facade systems & site integration' },
  { role: 'Interior Architecture', focus: 'Bespoke joinery, stone detailing, acoustics & daylighting' },
  { role: 'Material Research', focus: 'Quarried stone, timber ageing, patinated metals & textiles' },
  { role: 'Model & Visualization', focus: 'Physical plaster, wood & concrete spatial study models' },
];

export default function Studio() {
  return (
    <PageTransition>
      <main className="bg-[#F5F3EF] pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-14">
          <div className="max-w-4xl">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-5">The Practice</p>
              <h1 className="font-editorial text-[clamp(2.8rem,6.2vw,5.4rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#20201D]">
                Quiet architecture, shaped with{' '}
                <span className="italic">precision and restraint.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-[1.8] text-[#77746E]">
                ATELIER is a fictional contemporary architecture and interior design studio uniting
                European craft traditions with disciplined modern spatial thinking across
                residential, cultural, commercial, and hospitality commissions.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            <figure className="md:col-span-7">
              <ImageReveal>
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE7E1]">
                  <img
                    src={IMAGES.studioExterior.src}
                    alt={IMAGES.studioExterior.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageReveal>
              <figcaption className="mt-3 text-xs text-[#77746E]">
                Studio Headquarters — Industrial brick restored beside contemporary concrete
              </figcaption>
            </figure>
            <figure className="md:col-span-5 md:mt-20">
              <ImageReveal delay={0.12}>
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE7E1]">
                  <img
                    src={IMAGES.studioDesignRoom.src}
                    alt={IMAGES.studioDesignRoom.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageReveal>
              <figcaption className="mt-3 text-xs text-[#77746E]">
                Principal Design Room &amp; Monograph Library
              </figcaption>
            </figure>
          </div>

          {/* Core Values */}
          <section className="mt-24 md:mt-32 border-t border-[#D9D5CE] pt-16">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-4">Core Values</p>
              <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.6rem)] font-light text-[#20201D]">
                How We Think &amp; Build
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((val, i) => (
                <Reveal key={val.number} delay={i * 0.08}>
                  <div className="border-t border-[#D9D5CE] pt-6">
                    <span className="text-xs tracking-[0.2em] text-[#A18C73]">{val.number}</span>
                    <h3 className="mt-3 font-editorial text-2xl font-normal text-[#20201D]">
                      {val.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.75] text-[#77746E]">{val.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Studio Environment & Teams */}
          <section className="mt-24 md:mt-32 bg-[#171715] text-[#F4F1EA] p-8 sm:p-12 md:p-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <Reveal>
                  <p className="eyebrow text-[#A18C73]">Multidisciplinary Team</p>
                  <h2 className="font-editorial text-[clamp(2rem,3.8vw,3.2rem)] font-light leading-tight">
                    A collaborative workshop under one roof.
                  </h2>
                  <p className="text-sm leading-[1.8] text-[#A9A59C]">
                    Instead of separating exterior architecture from interiors and landscape, our
                    studio operates as an integrated collective organized around four disciplines.
                  </p>
                </Reveal>

                <div className="divide-y divide-[#2E2D29] border-t border-[#2E2D29]">
                  {DISCIPLINE_LEADS.map((lead) => (
                    <div key={lead.role} className="py-4">
                      <p className="font-editorial text-xl text-[#F4F1EA]">{lead.role}</p>
                      <p className="mt-1 text-xs text-[#A9A59C]">{lead.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <figure>
                  <div className="aspect-[4/3] overflow-hidden bg-[#21211E]">
                    <img
                      src={IMAGES.studioWorkshop.src}
                      alt={IMAGES.studioWorkshop.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs text-[#A9A59C]">
                    The Model Workshop
                  </figcaption>
                </figure>
                <figure className="sm:mt-10">
                  <div className="aspect-[4/3] overflow-hidden bg-[#21211E]">
                    <img
                      src={IMAGES.studioArchive.src}
                      alt={IMAGES.studioArchive.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs text-[#A9A59C]">
                    The Material Archives
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* Studio CTA */}
          <div className="mt-20 flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-t border-[#D9D5CE] pt-12">
            <div>
              <h2 className="font-editorial text-3xl md:text-4xl font-light text-[#20201D]">
                Ready to discuss a new space?
              </h2>
              <p className="mt-2 text-sm text-[#77746E]">
                We welcome select residential, cultural, and hospitality commissions.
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
