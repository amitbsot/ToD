import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bgPrimary: '#F7F9FC',
        bgSecondary: '#EDF3F8',
        navy: '#173B60',
        ocean: '#397DB8',
        skySoft: '#A8CEE9',
        turquoise: '#75C8C0',
        ink: '#1C2B3A',
        muted: '#647487',
        lavender: '#9B8AFB',
      },
      fontFamily: {
        sans: ['Heebo', 'Inter', 'system-ui', 'sans-serif'],
        latin: ['Inter', 'Heebo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(23, 59, 96, 0.08)',
        elevated: '0 24px 60px -16px rgba(23, 59, 96, 0.14)',
        glass: '0 8px 32px rgba(23, 59, 96, 0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config;
