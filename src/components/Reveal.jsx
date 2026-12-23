import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  animate,
} from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT_ONCE = { once: true, amount: 'some' };

/**
 * Fade-and-translate reveal for copy blocks, metadata, and sections.
 * Triggers reliably using the untransformed outer container with amount: 'some'.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.8,
  inView = true,
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldShow = !inView || isInView;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial masked vertical line reveal for large display headlines.
 * Observes the outer UNTRANSFORMED wrapper so clipped y-translated children
 * never prevent IntersectionObserver from triggering.
 */
export function TextReveal({
  lines,
  children,
  delay = 0,
  stagger = 0.1,
  duration = 0.9,
  inView = true,
  className = '',
  lineClassName = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldShow = !inView || isInView;
  const items = lines ?? (Array.isArray(children) ? children : [children]);

  return (
    <span ref={ref} className={`block ${className}`}>
      {items.map((line, i) => (
        <span
          key={i}
          className={`block overflow-hidden pb-[0.2em] -mb-[0.2em] ${lineClassName}`}
        >
          <motion.span
            className="block will-change-transform"
            initial={{ y: '105%', opacity: 0 }}
            animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Masked architectural image reveal with subtle inner scale settle.
 */
export function ImageReveal({ children, delay = 0, inView = true, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldShow = !inView || isInView;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
      animate={
        shouldShow
          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
          : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }
      }
      transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.05 }}
        animate={shouldShow ? { scale: 1 } : { scale: 1.05 }}
        transition={{ duration: 1.25, delay, ease: EDITORIAL_EASE }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Staggered container + item pair for principles, deliverables, metadata, and footer columns.
 */
export function StaggerContainer({
  children,
  stagger = 0.08,
  delay = 0,
  className = '',
  inView = true,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldShow = !inView || isInView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={shouldShow ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, y = 18, duration = 0.72, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Restrained GPU-only vertical parallax wrapper for architectural imagery.
 * Automatically disabled when prefers-reduced-motion is active.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  offset = 28,
  loading = 'lazy',
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnableParallax(false);
      return;
    }
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const update = () => setEnableParallax(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, [prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        style={enableParallax ? { y, scale: 1.09 } : undefined}
        className={`h-full w-full object-cover ${enableParallax ? 'will-change-transform' : ''} ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Subtle editorial numeric counter that animates once when entering the viewport.
 */
export function AnimatedCounter({ value, suffix = '', padZero = false, duration = 1.4, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const controls = animate(count, value, {
      duration,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value, duration, prefersReduced, count]);

  const formatted = padZero && display < 10 ? `0${display}` : String(display);

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}
