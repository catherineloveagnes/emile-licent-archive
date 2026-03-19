/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'museum-brown': '#3C2415',
        'museum-burgundy': '#722F37',
        'museum-gold': '#D4AF37',
        'museum-amber': '#B8860B',
        'museum-cream': '#F5F5DC',
        'museum-parchment': '#F4E4BC',
        'museum-dark': '#1A1A1A',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
