import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#EF4444',
          dark: '#DC2626',
          muted: '#FEE2E2',
          black: '#0B0B0F',
        },
        slate: {
          950: '#05060b',
        },
      },
      boxShadow: {
        glow: '0 10px 30px rgba(239, 68, 68, 0.35)',
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 0), linear-gradient(0deg, rgba(255,255,255,0.04) 1px, transparent 0)',
        'grid-dark':
          'linear-gradient(90deg, rgba(239,68,68,0.08) 1px, transparent 0), linear-gradient(0deg, rgba(239,68,68,0.08) 1px, transparent 0)',
      },
    },
  },
  plugins: [forms],
}

