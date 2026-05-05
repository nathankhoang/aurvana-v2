import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#080808',
        fg: '#F0EDE6',
        surface: '#111111',
        'surface-alt': '#1A1A1A',
        border: 'rgba(240, 237, 230, 0.1)',
        muted: 'rgba(240, 237, 230, 0.65)',
        accent: '#FF4D17',
        'accent-fg': '#080808',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        micro: '0.75rem',
        small: '0.875rem',
        body: '1rem',
        'body-lg': '1.125rem',
        h3: 'clamp(1.25rem, 1.8vw, 1.75rem)',
        h2: 'clamp(2rem, 3.5vw, 3.5rem)',
        h1: 'clamp(2.5rem, 5vw, 5rem)',
        display: 'clamp(5rem, 14vw, 16rem)',
      },
      borderRadius: {
        none: '0',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 12px rgba(0,0,0,0.2)',
        lg: '0 12px 32px rgba(0,0,0,0.3)',
        glow: '0 0 80px rgba(255, 77, 23, 0.35)',
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter: '-0.04em',
        tight: '-0.02em',
      },
    },
  },
} satisfies Config;
