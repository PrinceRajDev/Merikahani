/**
 * theme.js — Design token constants
 *
 * Single source of truth for colours, typography, spacing and motion.
 * These mirror tailwind.config.js so JS-side logic can reference them.
 * Import via: import { COLORS, FONTS, MOTION } from '@constants/theme'
 */

// ─── Colours ──────────────────────────────────────────────────────────────
export const COLORS = {
  navy:        '#101828',
  navyLight:   '#1D2939',
  navyDark:    '#0A1120',
  gold:        '#D4AF37',
  goldLight:   '#E5C96A',
  goldDark:    '#B8961E',
  goldMuted:   'rgba(212, 175, 55, 0.12)',
  ivory:       '#FAF7F0',
  ivoryDark:   '#F0EBE0',
  white:       '#FFFFFF',
  slate:       '#344054',
  slateLight:  '#475467',
  slateMuted:  '#667085',
}

// ─── Typography ───────────────────────────────────────────────────────────
export const FONTS = {
  display: '"Playfair Display", Georgia, serif',
  body:    'Inter, system-ui, sans-serif',
  hindi:   '"Noto Serif Devanagari", serif',
}

// ─── Breakpoints (match Tailwind config) ──────────────────────────────────
export const BREAKPOINTS = {
  xs:   375,
  sm:   640,
  md:   768,
  lg:  1024,
  xl:  1280,
  '2xl': 1440,
  '3xl': 1920,
}

// ─── Motion presets (Framer Motion) ───────────────────────────────────────
export const MOTION = {
  ease: {
    editorial: [0.25, 0.46, 0.45, 0.94],
    spring:    [0.34, 1.56, 0.64, 1],
    smooth:    [0.4, 0, 0.2, 1],
  },
  duration: {
    fast:   0.2,
    base:   0.35,
    slow:   0.6,
    slower: 0.9,
  },
  // Reusable variant presets for Framer Motion
  variants: {
    fadeInUp: {
      hidden:  { opacity: 0, y: 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      },
    },
    fadeIn: {
      hidden:  { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
      },
    },
    slideInLeft: {
      hidden:  { opacity: 0, x: -32 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      },
    },
    slideInRight: {
      hidden:  { opacity: 0, x: 32 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      },
    },
    staggerContainer: {
      hidden:  {},
      visible: {
        transition: { staggerChildren: 0.12, delayChildren: 0.1 },
      },
    },
  },
}

// ─── Z-index scale ────────────────────────────────────────────────────────
export const Z = {
  below:    -1,
  base:      0,
  raised:   10,
  dropdown: 100,
  sticky:   200,
  overlay:  300,
  modal:    400,
  toast:    500,
}
