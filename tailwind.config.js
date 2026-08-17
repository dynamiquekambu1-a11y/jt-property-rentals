/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#08213e',
          800: '#0d2f57',
          700: '#123d70',
        },
        brand: {
          600: '#1a56a0',
          500: '#2c72c7',
          400: '#5b93d6',
          100: '#e9f1fb',
          50: '#f4f8fd',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
