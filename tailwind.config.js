/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./projects.html",
    "./script.js"
  ],
  theme: {
    extend: {
      colors: {
        parot: {
          purple: '#8B5CF6',
          pink: '#EC4899',
          blue: '#3B82F6',
          cyan: '#06B6D4',
          emerald: '#10B981',
          dark: '#0f172a',
          darker: '#020617'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        arabic: ['Cairo', 'sans-serif']
      }
    }
  },
  plugins: []
};
