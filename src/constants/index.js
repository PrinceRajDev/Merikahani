/**
 * constants/index.js — Barrel export
 * Import all constants from one place:
 *   import { COLORS, MOTION, SITE } from '@constants'
 */

export * from './theme'

// ─── Site-level config ────────────────────────────────────────────────────
// Actual event details will be filled in from the original website
// during each development phase. Keep placeholders here for now.
export const SITE = {
  name:        'Meri Kitab Meri Kahani',
  tagline:     'The Magic of Writing',
  description: 'A premium literary event celebrating the art of writing and storytelling.',
  url:         'https://author.adhyyanbooks.com/merikitaabmerikahani',
  organiser:   'Adhyyan Books',
}
