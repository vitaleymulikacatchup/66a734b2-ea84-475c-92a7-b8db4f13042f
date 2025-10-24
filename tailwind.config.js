/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'rprt-red': '#c41e3a',
        'rprt-dark': '#2a2a2a',
        'rprt-gray': '#f5f5f5'
      },
      fontFamily: {
        'sans': ['Arial', 'Helvetica', 'sans-serif']
      }
    },
  },
  plugins: [],
}