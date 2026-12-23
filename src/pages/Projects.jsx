import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import { EDITORIAL_EASE, Reveal, TextReveal } from '../components/Reveal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <PageTransition>
      <main className="bg-[#F5F3EF] pt-32 pb-24 md:pt-40 md:pb-32 min-h-screen">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-14">
          <div className="border-b border-[#D9D5CE] pb-14">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-5">Portfolio Archive</p>
            </Reveal>
            <h1 className="font-editorial text-[clamp(3rem,6.5vw,5.6rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#20201D]">
              <TextReveal inView={false} delay={0.08} lines={['Selected Works']} />
            </h1>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#77746E]">
                A collection of spaces shaped by purpose, material and imagination. All projects
                presented here are conceptual studio studies.
              </p>
            </Reveal>

            {/* Category filter bar */}
            <div
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative pb-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-[#20201D]' : 'text-[#77746E] hover:text-[#20201D]'
                    }`}
                  >
                    {category}
                    <span className="ml-1.5 text-[10px] opacity-60">({count})</span>
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-underline"
                        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                        className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#20201D]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Grid with layout transitions */}
          <div className="mt-16">
            <LayoutGroup>
              <AnimatePresence mode="wait">
                {filtered.length > 0 ? (
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                    className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-12"
                  >
                    {filtered.map((project, idx) => {
                      const spanClass =
                        filtered.length === 1
                          ? 'md:col-span-9'
                          : idx % 4 === 0 || idx % 4 === 3
                          ? 'md:col-span-7'
                          : 'md:col-span-5 md:mt-16';
                      const aspectClass =
                        idx % 4 === 0 || idx % 4 === 3 ? 'aspect-[16/10]' : 'aspect-[5/4]';
                      return (
                        <div key={project.slug} className={spanClass}>
                          <ProjectCard
                            project={project}
                            aspectClass={aspectClass}
                            delay={idx * 0.05}
                            inView={false}
                          />
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="border border-[#D9D5CE] bg-[#EAE7E1]/60 p-12 md:p-16 text-center max-w-2xl mx-auto"
                  >
                    <p className="eyebrow text-[#A18C73] mb-3">{activeCategory}</p>
                    <h2 className="font-editorial text-3xl font-light text-[#20201D]">
                      Upcoming Studio Commissions
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#77746E]">
                      No published {activeCategory.toLowerCase()} case studies are included in the
                      current conceptual monograph yet. Explore all works or contact us to discuss a
                      commercial brief.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-6">
                      <button
                        type="button"
                        onClick={() => setActiveCategory('All')}
                        className="border border-[#20201D] px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D] hover:bg-[#20201D] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                      >
                        Show All Works
                      </button>
                      <Link
                        to="/#contact"
                        className="link-underline self-center text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]"
                      >
                        Inquire
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </LayoutGroup>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
