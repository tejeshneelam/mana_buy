/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#06060F',
          surface: '#0D0D1A',
          border: '#1E1B4B',
          purple: '#7C3AED',
          violet: '#A855F7',
          glow: '#DDD6FE',
          muted: '#64748B',
          text: '#F1F5F9',
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
