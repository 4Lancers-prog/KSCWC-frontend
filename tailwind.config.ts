// tailwind.config.ts — civic-trust token system.
// Recolored to a warm "light orange" identity: orange actions + light-orange surfaces on white,
// with a readable warm near-black dark end (used for body text + mastheads) and gold as the
// harmonizing secondary accent. The token name `navy` is kept so the whole app recolors from here.
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary scale — light-orange tints → orange actions → warm near-black.
        navy: {
          50: '#fff7ed',
          100: '#ffe8d2',
          200: '#fdd0a6',
          300: '#fbb072',
          400: '#f6873a',
          500: '#e85d14', // primary hover
          600: '#c2410c', // primary action (white text ≈ 5:1 — AA)
          700: '#9a3412', // strong accent / dark link text
          800: '#3c2a1f', // warm espresso (dark tiles + dark text)
          900: '#261a12', // warm near-black (headings, masthead, body text)
          950: '#1a0f09', // deepest
        },
        gold: {
          300: '#f6d56f',
          400: '#efc23f',
          500: '#dca81f',
          600: '#b9871a',
          700: '#8f6713',
        },
        kred: '#e23b2e',
        kyellow: '#ffcc00',
        mist: '#fff7ef',
        line: '#ecdfd2',
        ink: '#261a12',
        slate2: '#6b5a4c',
        success: '#15803d',
        danger: '#b91c1c',
      },
      fontFamily: {
        display: ['"Baloo Tamma 2"', '"Noto Sans Kannada"', 'system-ui', 'sans-serif'],
        sans: ['"Noto Sans Kannada"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { content: '1180px' },
      boxShadow: {
        card: '0 1px 2px rgba(60,30,10,0.05), 0 8px 24px rgba(60,30,10,0.07)',
        lift: '0 2px 4px rgba(60,30,10,0.07), 0 18px 44px rgba(60,30,10,0.12)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        'kscwc-rise': {
          from: { opacity: '0', transform: 'translateY(14px) scale(0.995)' },
          to: { opacity: '1', transform: 'none' },
        },
        'kscwc-sheen': {
          '0%': { backgroundPosition: '-150% 0' },
          '100%': { backgroundPosition: '150% 0' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
