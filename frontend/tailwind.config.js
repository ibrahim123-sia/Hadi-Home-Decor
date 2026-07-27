/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fbf8ee',
          100: '#f4ebd2',
          200: '#e8d4a3',
          300: '#d9b96f',
          400: '#cb9c43',
          500: '#c5a059', // Primary luxury gold accent
          600: '#b0802c',
          700: '#8d6023',
          800: '#734c23',
          900: '#613f21',
        },
        decor: {
          dark: '#0f141d',     // Deep Obsidian Slate
          card: '#161c27',     // Card Background Dark
          cream: '#faf8f5',    // Luxury Warm Cream
          sand: '#f2ece4',     // Warm Sand Accent
          accent: '#1e2638',   // Elevated Dark Accent
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'serif'],
      },
      boxShadow: {
        'gold-glow': '0 10px 30px -10px rgba(197, 160, 89, 0.3)',
        'luxury': '0 20px 40px -15px rgba(15, 20, 29, 0.08)',
      }
    },
  },
  plugins: [],
}