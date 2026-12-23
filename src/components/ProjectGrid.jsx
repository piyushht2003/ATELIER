import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';
import { Reveal, TextReveal } from './Reveal';

export default function ProjectGrid() {
  const [horizon, minimalist, veridian, casaSolis] = PROJECTS;

  return (
    <section id="projects" className="bg-[#EAE7E1] py-16 sm:py-20 md:py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:gap-8 md:flex-row md:items-end md:justify-between pb-10 md:pb-16 border-b border-[#D9D5CE]">
          <div>
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-4">02 — Selected Work</p>
            </Reveal>
            <h2 className="font-editorial text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#20201D]">
              <TextReveal
                lines={[
                  'A selection of',
                  <span key="p2" className="italic">
                    considered spaces.
                  </span>,
                ]}
                delay={0.08}
              />
            </h2>
          </div>

          <Reveal delay={0.14} className="max-w-md space-y-5">
            <p className="text-sm leading-relaxed text-[#77746E]">
              Each project begins with a question, develops through exploration and finds its
              expression in form.
            </p>
            <Link
              to="/projects"
              className="link-underline text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]"
            >
              Explore Archive
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 md:mt-20 space-y-12 sm:space-y-16 md:space-y-24 lg:space-y-28">
          <div className="grid grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <ProjectCard project={horizon} aspectClass="aspect-[16/10]" />
            </div>
            <div className="lg:col-span-5 lg:mt-24">
              <ProjectCard project={minimalist} aspectClass="aspect-[5/4]" delay={0.12} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:mt-16">
              <ProjectCard project={veridian} aspectClass="aspect-[5/4]" />
            </div>
            <div className="lg:col-span-7">
              <ProjectCard project={casaSolis} aspectClass="aspect-[16/9]" delay={0.12} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
