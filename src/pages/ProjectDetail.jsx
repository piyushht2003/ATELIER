import { useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ImageGallery from '../components/ImageGallery';
import {
  EDITORIAL_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '../components/Reveal';
import { getProjectBySlug, getNextProject } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const nextProject = getNextProject(project.slug);

  return (
    <PageTransition>
      <main className="bg-[#F5F3EF]">
        {/* Full-width project hero with subtle parallax */}
        <section
          ref={heroRef}
          className="relative flex min-h-[82svh] w-full flex-col justify-end overflow-hidden bg-[#171715] text-[#F4F1EA]"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: heroY }}
            className="absolute inset-0 will-change-transform"
          >
            <motion.img
              src={project.gallery[0]?.src || project.cover.src}
              alt={project.cover.alt}
              initial={prefersReduced ? { opacity: 1 } : { scale: 1.07, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.45, ease: EDITORIAL_EASE }}
              className="h-full w-full object-cover will-change-transform"
            />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(23,23,21,0.48) 0%, rgba(23,23,21,0.18) 45%, rgba(23,23,21,0.84) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 pt-32 md:px-10 md:pb-20 lg:px-14">
            <Link
              to="/projects"
              className="group mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#F4F1EA]/80 hover:text-[#F4F1EA] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              All Projects
            </Link>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
              className="eyebrow text-[#A18C73] mb-4"
            >
              Project {project.number} · {project.categoryLabel}
            </motion.p>

            <h1 className="font-editorial text-[clamp(2.8rem,6.5vw,5.8rem)] font-light leading-[0.98] tracking-[-0.02em]">
              <TextReveal inView={false} delay={0.18} lines={[project.title]} />
            </h1>

            <StaggerContainer
              inView={false}
              delay={0.38}
              stagger={0.07}
              className="mt-8 flex flex-wrap gap-x-10 gap-y-3 border-t border-[#F4F1EA]/20 pt-6 text-xs uppercase tracking-[0.18em] text-[#F4F1EA]/80"
            >
              <StaggerItem y={10}>
                <span>{project.location}</span>
              </StaggerItem>
              <StaggerItem y={10}>
                <span>{project.year}</span>
              </StaggerItem>
              <StaggerItem y={10}>
                <span>{project.area}</span>
              </StaggerItem>
              <StaggerItem y={10}>
                <span className="text-[#A18C73]">{project.status}</span>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* Overview, Concept & Project Specifications */}
        <section className="mx-auto max-w-[1600px] px-6 py-20 md:px-10 md:py-28 lg:px-14">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-12">
              <Reveal>
                <p className="eyebrow text-[#77746E] mb-4">Architectural Overview</p>
                <p className="font-editorial text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-[1.35] text-[#20201D]">
                  {project.summary}
                </p>
                <p className="mt-6 text-[0.95rem] leading-[1.85] text-[#77746E]">
                  {project.overview}
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="border-t border-[#D9D5CE] pt-10">
                  <p className="eyebrow text-[#77746E] mb-4">Design Concept</p>
                  <p className="text-[0.95rem] leading-[1.85] text-[#77746E]">{project.concept}</p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <div className="border border-[#D9D5CE] bg-[#EAE7E1]/70 p-7 sm:p-9">
                  <p className="eyebrow text-[#77746E] mb-6 pb-4 border-b border-[#D9D5CE]">
                    Project Dossier
                  </p>
                  <dl className="divide-y divide-[#D9D5CE]">
                    {project.details.map((row) => (
                      <div key={row.label} className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4 py-3.5 sm:py-4">
                        <dt className="sm:col-span-5 text-[11px] uppercase tracking-[0.15em] text-[#77746E]">
                          {row.label}
                        </dt>
                        <dd className="sm:col-span-7 text-sm text-[#20201D] leading-relaxed">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 pt-4 border-t border-[#D9D5CE] text-[11px] text-[#77746E] leading-relaxed">
                    Note: This project is presented as fictional, conceptual portfolio work by
                    ATELIER.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Full Architectural Gallery with Lightbox */}
        <section className="mx-auto max-w-[1600px] px-6 pb-24 md:px-10 md:pb-32 lg:px-14">
          <div className="border-t border-[#D9D5CE] pt-16 mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <Reveal>
                <p className="eyebrow text-[#77746E] mb-3">Visual Study</p>
              </Reveal>
              <h2 className="font-editorial text-4xl font-light text-[#20201D]">
                <TextReveal lines={['Spatial Gallery']} delay={0.08} />
              </h2>
            </div>
            <p className="text-xs text-[#77746E]">
              Select any photograph to open the fullscreen viewer
            </p>
          </div>

          <ImageGallery images={project.gallery} title={project.title} />
        </section>

        {/* Next Project Navigation */}
        <section className="bg-[#EAE7E1] border-t border-[#D9D5CE]">
          <Link
            to={`/projects/${nextProject.slug}`}
            data-cursor="view"
            className="group block mx-auto max-w-[1600px] px-6 py-20 md:px-10 md:py-24 lg:px-14"
          >
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <p className="eyebrow text-[#77746E] mb-4">Next Project</p>
                <h3 className="font-editorial text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] text-[#20201D] group-hover:text-[#A18C73] transition-colors duration-400">
                  {nextProject.title}
                </h3>
                <p className="mt-4 inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]">
                  Explore Project {nextProject.number}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-2" />
                </p>
              </div>
              <div className="md:col-span-5">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#D9D5CE]">
                  <img
                    src={nextProject.cover.src}
                    alt={nextProject.cover.alt}
                    loading="lazy"
                    className="h-full w-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </div>
              </div>
            </div>
          </Link>
        </section>
      </main>
    </PageTransition>
  );
}
