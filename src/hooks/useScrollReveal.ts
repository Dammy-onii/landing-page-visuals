import { useRef } from 'react';
import { useInView, type Variants } from 'framer-motion';

export const revealEase = [0.22, 1, 0.36, 1] as const;

/**
 * Returns { ref, inView } — attaches a ref to your element and reports
 * whether it has crossed into the viewport (once).
 */
export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

/** Standard "fade up" variant set for motion.div */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: revealEase, delay },
  }),
};

/** "Fade in" — no y shift */
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.9, ease: 'easeOut', delay },
  }),
};

/** Slide in from left */
export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: revealEase, delay },
  }),
};

/** Slide in from right */
export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: revealEase, delay },
  }),
};

/** Stagger container */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};
