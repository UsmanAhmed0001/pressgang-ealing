/**
 * Press Gang Ealing — Framer Motion animation variants
 * Import these in any component for consistent motion.
 */

import type { Variants } from "framer-motion";

// ─── Fade up (standard scroll reveal) ────────────────────────────────────────

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Stagger container ────────────────────────────────────────────────────────

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

// ─── Card reveal (scale + fade) ───────────────────────────────────────────────

export const cardReveal: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Slide in from left ───────────────────────────────────────────────────────

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Slide in from right ──────────────────────────────────────────────────────

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Mobile menu overlay ──────────────────────────────────────────────────────

export const menuOverlay: Variants = {
  closed: { x: "100%" },
  open: {
    x: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

export const menuItem: Variants = {
  closed: { opacity: 0, x: 30 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.07, duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Floating card presets ────────────────────────────────────────────────────

export const CARD_FLOAT_1 = {
  animate: {
    y: [0, -14, 0],
    transition: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
  },
};

export const CARD_FLOAT_2 = {
  animate: {
    y: [0, 12, 0],
    transition: {
      duration: 7.5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1,
    },
  },
};

export const CARD_FLOAT_3 = {
  animate: {
    y: [0, -9, 0],
    rotate: [0, 0.8, 0],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 0.5,
    },
  },
};

// ─── Ambient blob ─────────────────────────────────────────────────────────────

export const BLOB_FLOAT = {
  animate: {
    y: [0, -22, 0],
    x: [0, 10, 0],
    opacity: [0.45, 0.72, 0.45],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
  },
};
