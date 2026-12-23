import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { ARTICLES } from '../data/articles';
import { Reveal, ImageReveal } from '../components/Reveal';

export default function JournalPage() {
  return (
    <PageTransition>
      <main className="bg-[#F5F3EF] pt-32 pb-24 md:pt-40 md:pb-32 min-h-screen">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-14">
          <div className="max-w-3xl border-b border-[#D9D5CE] pb-14">
            <Reveal>
              <p className="eyebrow text-[#77746E] mb-5">Editorial Notes</p>
              <h1 className="font-editorial text-[clamp(3rem,6.4vw,5.6rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#20201D]">
                Journal
              </h1>
              <p className="mt-6 text-base leading-[1.8] text-[#77746E]">
                Reflections on materiality, spatial calm, quarry visits, and physical model-making
                from inside the studio.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 space-y-20">
            {ARTICLES.map((article, idx) => (
              <article
                key={article.slug}
                className="group border-b border-[#D9D5CE] pb-16 last:border-b-0"
              >
                <Link
                  to={`/journal/${article.slug}`}
                  className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center"
                >
                  <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                    <ImageReveal delay={idx * 0.06}>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE7E1]">
                        <img
                          src={article.cover.src}
                          alt={article.cover.alt}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </ImageReveal>
                  </div>

                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-[#77746E] mb-4">
                      <span className="text-[#A18C73]">{article.category}</span>
                      <span>·</span>
                      <span>{article.date}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.1rem)] font-light leading-[1.08] text-[#20201D] group-hover:text-[#A18C73] transition-colors">
                      {article.title}
                    </h2>
                    <p className="mt-5 text-[0.95rem] leading-[1.8] text-[#77746E]">
                      {article.excerpt}
                    </p>
                    <span className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D]">
                      Read Full Essay
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
