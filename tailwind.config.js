/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'glass-bg': 'rgba(10, 10, 10, 0.7)',
        'glass-border': 'rgba(255, 255, 255, 0.05)',
        'primary': '#ff3b3b',
        'primary-soft': '#ff5c5c',
        'secondary': '#a855f7',
        'accent': '#06b6d4',
        'dark-bg': '#000000',
        'dark-surface': '#0a0a0a',
        'dark-card': '#121212',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
