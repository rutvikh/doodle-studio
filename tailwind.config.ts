import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef9ee',
          100: '#fef0d0',
          200: '#fdd99a',
          300: '#fcbb5c',
          400: '#fa9a2c',
          500: '#f87c0c',
          600: '#e95c07',
          700: '#c14009',
          800: '#9a320f',
          900: '#7c2b10',
        },
      },
      fontFamily: {
        display: ['Nunito', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
