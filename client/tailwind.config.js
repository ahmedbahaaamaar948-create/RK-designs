/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        espresso: '#292117',
        mauve: '#5b4d51',
        sand: '#dcc39e',
        beige: '#ebdecb',
        cream: '#f4eade',
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 24px 80px rgba(41, 33, 23, .12)' },
    },
  },
  plugins: [],
};