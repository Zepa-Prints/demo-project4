/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0B1530', soft: '#16224A', 900: '#060D20' },
        mist: '#F3F3F1',
        gold: { DEFAULT: '#F2B01E', soft: '#FFE7A8' },
        sky: { DEFAULT: '#4D7EFF', pale: '#A9C4FF' },
        rank: '#E5484D',
        leaf: '#3DBF7A',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        telugu: ['"Noto Sans Telugu"', 'sans-serif'],
      },
      maxWidth: { site: '1440px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
