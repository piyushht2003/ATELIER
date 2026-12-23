import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { Reveal, ImageReveal } from '../components/Reveal';

export default function JournalDetail() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return <Navigate to="/journal" replace />;
  }

  const currentIdx = ARTICLES.findIndex((a) => a.slug === article.slug);
  const nextArticle = ARTICLES[(currentIdx + 1) % ARTICLES.length];

  return (
    <PageTransition>
      <main className="bg-[#F5F3EF] pt-32 pb-24 md:pt-40 md:pb-32">
        <article className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-14">
          <Link
            to="/journal"
            className="mb-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#77746E] hover:text-[#20201D] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Journal
          </Link>

          <Reveal>
            <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-[#77746E] mb-5">
              <span className="text-[#A18C73]">{article.category}</span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="font-editorial text-[clamp(2.8rem,6vw,4.8rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#20201D]">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl font-editorial text-2xl font-light leading-relaxed text-[#77746E]">
              {article.excerpt}
            </p>
          </Reveal>

          <div className="mt-12">
            <ImageReveal>
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE7E1]">
                <img
                  src={article.cover.src}
                  alt={article.cover.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          {/* Editorial body */}
          <div className="mx-auto mt-16 max-w-2xl space-y-7 text-[1.02rem] leading-[1.88] text-[#20201D]/85">
            {article.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p>{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.14}>
              <blockquote className="my-12 border-l-2 border-[#A18C73] pl-6 font-editorial text-2xl md:text-3xl italic font-light leading-snug text-[#20201D]">
                {article.pullQuote}
              </blockquote>
            </Reveal>
          </div>

          {article.secondaryImage && (
            <div className="mt-14">
              <figure>
                <ImageReveal>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE7E1]">
                    <img
                      src={article.secondaryImage.src}
                      alt={article.secondaryImage.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </ImageReveal>
                <figcaption className="mt-3 text-xs text-[#77746E] tracking-wide">
                  {article.secondaryImage.alt}
                </figcaption>
              </figure>
            </div>
          )}

          {/* Next article navigation */}
          <div className="mt-24 border-t border-[#D9D5CE] pt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-[#77746E] mb-3">Next Essay</p>
              <Link
                to={`/journal/${nextArticle.slug}`}
                className="font-editorial text-3xl md:text-4xl font-light text-[#20201D] hover:text-[#A18C73] transition-colors"
              >
                {nextArticle.title}
              </Link>
            </div>
            <Link
              to={`/journal/${nextArticle.slug}`}
              className="link-underline text-[11px] uppercase tracking-[0.2em] font-medium text-[#20201D] self-start sm:self-auto"
            >
              Read Essay
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </article>
      </main>
    </PageTransition>
  );
}
