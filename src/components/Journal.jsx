import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { ImageReveal, Reveal, TextReveal } from './Reveal';

export default function Journal() {
  return (
    <section id="journal" className="bg-[#F5F3EF] py-16 sm:py-20 md:py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10 md:pb-16 border-b border-[#D9D5CE]">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-4">06 — Journal</p>
            </Reveal>
            <h2 className="font-editorial text-[clamp(2.5rem,5vw,4.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#20201D]">
              <TextReveal
                lines={[
                  'Notes on space',
                  <span key="j2" className="italic">
                    and perspective.
                  </span>,
                ]}
                delay={0.08}
              />
            </h2>
            <Reveal delay={0.14}>
              <p className="mt-5 text-sm md:text-[0.95rem] leading-[1.8] text-[#77746E]">
                Thoughts, observations and explorations on architecture, materiality, culture and
                the spaces we inhabit.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <Link
              to="/journal"
              className="link-underline text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]"
            >
              All Essays
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 md:mt-16 grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-12 lg:gap-10">
          {ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              className={`group flex flex-col ${
                idx === 0 ? 'lg:col-span-5' : idx === 1 ? 'lg:col-span-4' : 'lg:col-span-3'
              }`}
            >
              <Link to={`/journal/${article.slug}`} className="flex h-full flex-col" data-cursor="view">
                <ImageReveal delay={idx * 0.08}>
                  <div
                    className={`relative w-full overflow-hidden bg-[#EAE7E1] ${
                      idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={article.cover.src}
                      alt={article.cover.alt}
                      loading="lazy"
                      className="h-full w-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                </ImageReveal>

                <Reveal delay={idx * 0.08 + 0.1} y={14} className="mt-5 flex flex-1 flex-col justify-between border-t border-[#D9D5CE] pt-4">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#77746E] mb-3">
                      <span className="text-[#A18C73]">{article.category}</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-editorial text-2xl md:text-[1.8rem] font-normal leading-snug text-[#20201D] group-hover:text-[#A18C73] transition-colors duration-300">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#77746E]">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-medium text-[#20201D]">
                    Read Essay
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Reveal>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
