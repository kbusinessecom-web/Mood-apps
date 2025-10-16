// tailwind.config.js: Design tokens (sage green, beige, off-white)
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#8BA691',
          dark: '#6F8F77',
          light: '#A9BDAE',
        },
        beige: '#F3EDE0',
        offwhite: '#FAFAF7',
      },
    },
  },
  plugins: [],
};
