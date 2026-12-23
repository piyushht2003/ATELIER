import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE, ImageReveal, VIEWPORT_ONCE } from './Reveal';

export default function ProjectCard({
  project,
  aspectClass = 'aspect-[16/10]',
  delay = 0,
  inView = true,
}) {
  return (
    <motion.article layout transition={{ duration: 0.5, ease: EDITORIAL_EASE }} className="group">
      <Link to={`/projects/${project.slug}`} className="block" data-cursor="view">
        <ImageReveal delay={delay} inView={inView}>
          <div className={`relative w-full overflow-hidden bg-[#EAE7E1] ${aspectClass}`}>
            <img
              src={project.cover.src}
              alt={project.cover.alt}
              loading={inView ? 'lazy' : 'eager'}
              className="h-full w-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#171715]/0 transition-colors duration-500 group-hover:bg-[#171715]/18" />

            {/* Refined hover indicator */}
            <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between opacity-0 translate-y-2 transition-all duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0">
              <span className="bg-[#171715]/75 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-[#F4F1EA] backdrop-blur-sm">
                Explore Project
              </span>
              <span className="flex h-9 w-9 items-center justify-center bg-[#F5F3EF]/92 text-[#20201D]">
                <ArrowUpRight className="h-4 w-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </ImageReveal>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          {...(inView
            ? { whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_ONCE }
            : { animate: { opacity: 1, y: 0 } })}
          transition={{ duration: 0.7, delay: delay + 0.08, ease: EDITORIAL_EASE }}
          className="mt-4 md:mt-5 flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4 border-t border-[#D9D5CE] pt-4"
        >
          <div className="space-y-1">
            <div className="flex items-baseline gap-2.5 sm:gap-3">
              <span className="text-[11px] font-medium tracking-[0.18em] text-[#A18C73] shrink-0">
                {project.number}
              </span>
              <h3 className="font-editorial text-[1.55rem] sm:text-2xl md:text-[1.85rem] font-normal leading-tight text-[#20201D] transition-colors duration-300 group-hover:text-[#A18C73]">
                {project.title}
              </h3>
            </div>
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.15em] text-[#77746E] pl-0 sm:pl-7 transition-transform duration-400 group-hover:translate-x-1">
              {project.categoryLabel} · {project.location}
            </p>
          </div>
          <span className="shrink-0 text-[11px] sm:text-xs tracking-[0.14em] text-[#77746E] sm:pt-1">
            {project.year}
          </span>
        </motion.div>
      </Link>
    </motion.article>
  );
}
