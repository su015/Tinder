/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'glass-bg': 'rgba(15, 23, 42, 0.6)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
        'primary': '#ff4b4b',
        'secondary': '#1e293b',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
