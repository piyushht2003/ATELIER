import { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { EDITORIAL_EASE, ImageReveal } from './Reveal';

export default function ImageGallery({ images = [], title = 'Project gallery' }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + images.length) % images.length));
  }, [images.length]);
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, close, prev, next]);

  if (!images.length) return null;

  const lightbox = (
    <AnimatePresence>
      {activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#171715] p-5 md:p-8 text-[#F4F1EA]"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} lightbox`}
          onClick={close}
        >
          <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <div className="space-y-0.5">
              <p className="eyebrow text-[#A9A59C]">{title}</p>
              <p className="text-xs text-[#F4F1EA]/85 tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
                {images[activeIndex].caption ? ` — ${images[activeIndex].caption}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              className="flex h-11 w-11 items-center justify-center border border-[#2E2D29] text-[#F4F1EA] hover:border-[#A18C73] transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center py-6 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              className="absolute left-0 md:left-2 z-10 flex h-10 w-10 md:h-11 md:w-11 items-center justify-center bg-[#171715]/80 border border-[#2E2D29] text-[#F4F1EA] hover:border-[#A18C73] transition-colors cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={images[activeIndex].src}
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                initial={{ opacity: 0, scale: 0.975 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.975 }}
                transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                className="max-h-[72vh] md:max-h-[76vh] max-w-[78vw] sm:max-w-[84vw] md:max-w-[88vw] object-contain will-change-transform"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={next}
              className="absolute right-0 md:right-2 z-10 flex h-10 w-10 md:h-11 md:w-11 items-center justify-center bg-[#171715]/80 border border-[#2E2D29] text-[#F4F1EA] hover:border-[#A18C73] transition-colors cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2" onClick={(e) => e.stopPropagation()}>
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`h-1.5 transition-all duration-300 cursor-pointer ${
                  i === activeIndex ? 'w-8 bg-[#A18C73]' : 'w-3 bg-[#F4F1EA]/30 hover:bg-[#F4F1EA]/60'
                }`}
                aria-label={`View image ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <div className="space-y-8 md:space-y-12">
        {/* First image full-width feature */}
        <figure className="group">
          <ImageReveal>
            <button
              type="button"
              data-cursor="zoom"
              onClick={() => setActiveIndex(0)}
              className="relative block w-full overflow-hidden bg-[#EAE7E1] text-left cursor-zoom-in"
              aria-label={`Open ${images[0].caption || title} in fullscreen`}
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={images[0].src}
                  alt={images[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>
              <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center bg-[#171715]/75 text-[#F4F1EA] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4 stroke-[1.5]" />
              </span>
            </button>
          </ImageReveal>
          {images[0].caption && (
            <figcaption className="mt-3 flex items-center justify-between text-xs text-[#77746E]">
              <span className="tracking-wide">{images[0].caption}</span>
              <span className="eyebrow opacity-70">Click to enlarge</span>
            </figcaption>
          )}
        </figure>

        {/* Middle two images asymmetric pair */}
        {images.length >= 3 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            {images.slice(1, 3).map((img, i) => (
              <figure
                key={img.src}
                className={`group ${i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-16'}`}
              >
                <ImageReveal delay={i * 0.1}>
                  <button
                    type="button"
                    data-cursor="zoom"
                    onClick={() => setActiveIndex(i + 1)}
                    className="relative block w-full overflow-hidden bg-[#EAE7E1] text-left cursor-zoom-in"
                    aria-label={`Open ${img.caption || title} in fullscreen`}
                  >
                    <div
                      className={`w-full overflow-hidden ${
                        i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="h-full w-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                      />
                    </div>
                    <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center bg-[#171715]/75 text-[#F4F1EA] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5 stroke-[1.5]" />
                    </span>
                  </button>
                </ImageReveal>
                {img.caption && (
                  <figcaption className="mt-3 text-xs text-[#77746E] tracking-wide">
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {/* Fourth image wide editorial finish */}
        {images.slice(3).map((img, i) => (
          <figure key={img.src} className="group">
            <ImageReveal>
              <button
                type="button"
                data-cursor="zoom"
                onClick={() => setActiveIndex(i + 3)}
                className="relative block w-full overflow-hidden bg-[#EAE7E1] text-left cursor-zoom-in"
                aria-label={`Open ${img.caption || title} in fullscreen`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-full w-full object-cover will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center bg-[#171715]/75 text-[#F4F1EA] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4 stroke-[1.5]" />
                </span>
              </button>
            </ImageReveal>
            {img.caption && (
              <figcaption className="mt-3 text-xs text-[#77746E] tracking-wide">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Portal to document.body so fixed inset-0 is NEVER trapped by ancestor transforms */}
      {typeof document !== 'undefined' && createPortal(lightbox, document.body)}
    </>
  );
}
