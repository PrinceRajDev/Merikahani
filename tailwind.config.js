/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // ─── Colour Palette — Premium Literary Edition ─────────────────────
      // Midnight Blue, Champagne Gold and Deep Burgundy
      colors: {
        // Midnight Blue (primary dark background)
        navy: {
          DEFAULT: '#0D1522',
          light:   '#172235',
          dark:    '#090E19',
        },
        // Champagne Gold (primary accent — warmer than #D4AF37)
        gold: {
          DEFAULT: '#E5BE78',
          light:   '#EED09A',
          dark:    '#C9A050',
          muted:   'rgba(229,190,120,0.12)',
        },
        // Warm Ivory (light backgrounds and primary text)
        ivory: {
          DEFAULT: '#FFF5E8',
          dark:    '#F2E6D3',
        },
        // Deep Burgundy (editorial accent — decorative layer behind video)
        burgundy: {
          DEFAULT: '#801C36',
          light:   '#9E2242',
          dark:    '#5C1427',
          muted:   'rgba(128,28,54,0.15)',
        },
        // Muted text (readable supporting copy)
        slate: {
          DEFAULT: '#C9BFC4',
          light:   '#DDD5D9',
          lighter: '#EDE9EB',
        },
      },

      // ─── Typography ────────────────────────────────────────────────────
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        hindi: ['"Noto Serif Devanagari"', 'serif'],
      },
      fontSize: {
        // Editorial scale — fluid-ready values
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        xs: ['0.75rem', { lineHeight: '1.125rem' }],
        sm: ['0.875rem', { lineHeight: '1.375rem' }],
        base: ['1rem', { lineHeight: '1.625rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.875rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.375rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.75rem' }],
        '5xl': ['3rem', { lineHeight: '3.5rem' }],
        '6xl': ['3.75rem', { lineHeight: '4.25rem' }],
        '7xl': ['4.5rem', { lineHeight: '5rem' }],
        '8xl': ['6rem', { lineHeight: '6.5rem' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        tight: '-0.01em',
        normal: '0em',
        wide: '0.02em',
        wider: '0.05em',
        widest: '0.1em',
        caps: '0.15em',
      },

      // ─── Spacing & Layout ───────────────────────────────────────────────
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
        34: '8.5rem',
        38: '9.5rem',
        42: '10.5rem',
        46: '11.5rem',
        50: '12.5rem',
        54: '13.5rem',
        58: '14.5rem',
        62: '15.5rem',
        66: '16.5rem',
        70: '17.5rem',
        74: '18.5rem',
        78: '19.5rem',
        82: '20.5rem',
        86: '21.5rem',
        90: '22.5rem',
        94: '23.5rem',
        98: '24.5rem',
        128: '32rem',
        144: '36rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
        site: '1200px',
        prose: '72ch',
        narrow: '56ch',
      },

      // ─── Borders & Radius ───────────────────────────────────────────────
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      // ─── Shadows ────────────────────────────────────────────────────────
      boxShadow: {
        'gold-sm':  '0 2px 8px 0 rgba(229,190,120,0.18)',
        'gold-md':  '0 4px 24px 0 rgba(229,190,120,0.25)',
        'gold-lg':  '0 8px 48px 0 rgba(229,190,120,0.30)',
        'burg-sm':  '0 2px 8px 0 rgba(128,28,54,0.25)',
        'burg-md':  '0 4px 24px 0 rgba(128,28,54,0.35)',
        'navy-sm':  '0 2px 8px 0 rgba(10,8,16,0.3)',
        'navy-md':  '0 4px 24px 0 rgba(10,8,16,0.5)',
        'navy-lg':  '0 8px 48px 0 rgba(10,8,16,0.7)',
        'editorial':'0 1px 0 0 rgba(229,190,120,0.3)',
        'cinematic':'0 24px 80px rgba(10,8,16,0.75), 0 4px 20px rgba(128,28,54,0.2)',
      },

      // ─── Animations ─────────────────────────────────────────────────────
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      // ─── Background Patterns ────────────────────────────────────────────
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },

      // ─── Screen Breakpoints ─────────────────────────────────────────────
      screens: {
        xs: '375px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
        '3xl': '1920px',
      },

      // ─── Aspect Ratios ──────────────────────────────────────────────────
      aspectRatio: {
        '4/3': '4 / 3',
        '3/4': '3 / 4',
        '16/9': '16 / 9',
        '21/9': '21 / 9',
        golden: '1.618 / 1',
      },
    },
  },
  plugins: [],
}
