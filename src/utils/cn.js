/**
 * cn.js — Class name utility
 *
 * Merges Tailwind class strings safely, filtering falsy values.
 * Lightweight alternative to clsx + tailwind-merge for this project size.
 *
 * Usage:
 *   cn('base-class', condition && 'conditional-class', 'another-class')
 */
export function cn(...classes) {
  return classes
    .flat()
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}
