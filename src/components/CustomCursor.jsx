import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion, AnimatePresence } from 'framer-motion';

/**
 * Minimal desktop-only custom cursor indicator.
 * Shows a subtle dot/ring normally, expands on interactive links,
 * and reveals "VIEW" over elements with data-cursor="view" or a subtle ring over data-cursor="zoom".
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'link' | 'view' | 'zoom'

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 36, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 420, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      if (!target) {
        setMode('default');
        return;
      }

      if (target.closest('[role="dialog"]')) {
        setMode('link');
      } else if (target.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (target.closest('[data-cursor="zoom"]')) {
        setMode('zoom');
      } else if (target.closest('a, button, [role="tab"], input, select, textarea')) {
        setMode('link');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, rawX, rawY, visible]);

  if (!enabled) return null;

  const isView = mode === 'view';
  const isZoom = mode === 'zoom';
  const isLink = mode === 'link';

  const size = isView ? 76 : isZoom ? 64 : isLink ? 34 : 12;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[150] -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center rounded-full"
      style={{ x, y }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor: isView || isZoom ? 'rgba(23, 23, 21, 0.86)' : 'rgba(161, 140, 115, 0.16)',
        borderColor: isView || isZoom ? 'rgba(244, 241, 234, 0.32)' : 'rgba(161, 140, 115, 0.65)',
        borderWidth: 1,
      }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence mode="wait">
        {isView && (
          <motion.span
            key="view"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18 }}
            className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#F4F1EA]"
          >
            View
          </motion.span>
        )}
        {isZoom && (
          <motion.span
            key="zoom"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18 }}
            className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#F4F1EA]"
          >
            Open
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
