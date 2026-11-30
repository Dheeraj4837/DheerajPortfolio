/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bgPrimary: '#0B0F14',
        bgSecondary: '#111820',
        bgCard: '#171E27',
        accentPrimary: '#F59E0B',
        accentSecondary: '#D97706',
        textPrimary: '#F5F5F5',
        textSecondary: '#A1A1AA',
        borderSubtle: '#29313B',
        success: '#22C55E',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        signature: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        glowOrange: '0 0 28px rgba(245, 158, 11, 0.28)',
        glowOrangeSoft: '0 0 18px rgba(245, 158, 11, 0.14)',
        cardDark: '0 16px 40px -16px rgba(0, 0, 0, 0.7)',
      },
    },
  },
  plugins: [],
};
