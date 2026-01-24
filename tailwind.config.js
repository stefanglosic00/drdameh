/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#020617', // Deepest Midnight Blue
          light: '#0F172A',   // Rich Slate
          lighter: '#1E293B', // Lighter Slate for cards
        },
        gold: {
          DEFAULT: '#C5A059', // Elegant Muted Gold (Luxury)
          bright: '#FFD700',  // Highlight Gold
          dim: '#856A30',
        },
        text: {
          light: '#F8FAFC', // White/Off-white
          dim: '#94A3B8',   // Muted Text
        }
      },
      backgroundImage: {
        'gradient-cinematic': 'linear-gradient(180deg, rgba(2,6,23,0) 0%, #020617 100%)',
        'gradient-gold': 'linear-gradient(135deg, #C5A059 0%, #E8C570 100%)',
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(197, 160, 89, 0.15)',
      }
    },
  },
  plugins: [],
}