import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './Reveal';

const WORDMARK = 'ATELIER'.split('');
const STORAGE_KEY = 'atelier_loader_seen';

export default function PageLoader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    if (prefersReduced) {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
      setVisible(false);
      onComplete?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 1150;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out curve for the hairline progress bar
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          try {
            sessionStorage.setItem(STORAGE_KEY, '1');
          } catch {
            // ignore storage restrictions
          }
          document.body.style.overflow = '';
          setVisible(false);
          onComplete?.();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [visible, prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="atelier-loader"
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#171715] text-[#F4F1EA]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-8 px-6">
            <div className="flex items-center overflow-hidden">
              {WORDMARK.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 + idx * 0.055,
                    ease: EDITORIAL_EASE,
                  }}
                  className="font-editorial text-[clamp(2.4rem,6vw,4.2rem)] font-light tracking-[0.28em] uppercase leading-none"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            <div className="w-48 sm:w-56 space-y-2.5">
              <div className="relative h-[1px] w-full bg-[#2E2D29] overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-[#A18C73]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#A9A59C]">
                <span>Architecture Studio</span>
                <span className="tabular-nums">{String(progress).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
