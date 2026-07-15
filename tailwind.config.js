/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ayurveda: {
          green: '#1a5d3a',
          gold: '#d4af37',
          cream: '#f5f1e8',
        },
      },
    },
  },
  plugins: [],
}
