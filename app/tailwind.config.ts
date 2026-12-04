export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#A21CAF',
          50: '#f8edf9',
          100: '#f0dbf2',
          200: '#e1b6e5',
          700: '#71147a',
        },
        paper: '#f8fafc',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        target: ['var(--font-target)'],
      },
    },
  },
  plugins: [],
};
