/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#092B32',
        abyss: '#061F25',
        deep: '#16434A',
        pink: { DEFAULT: '#E99BB8', hover: '#F0B0C8' },
        glow: '#F5C6D5',
        gold: '#E8C477',
        sun: '#FFD477',
        mint: '#B5D6C8',
        ivory: '#FFF8EC',
        ink: '#1F2D30',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif Devanagari"', 'serif'],
        sans: ['"Manrope"', '"Noto Sans Devanagari"', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      backgroundImage: {
        'sky-night':
          'radial-gradient(60% 55% at 0% 100%, rgba(233,155,184,.30), transparent 70%), radial-gradient(55% 50% at 100% 85%, rgba(233,155,184,.24), transparent 70%), radial-gradient(70% 60% at 50% 0%, rgba(22,67,74,.95), transparent 75%), linear-gradient(180deg, #061F25, #092B32)',
        'deep-wash':
          'radial-gradient(45% 40% at 100% 0%, rgba(233,155,184,.12), transparent 70%), radial-gradient(45% 40% at 0% 100%, rgba(233,155,184,.10), transparent 70%), linear-gradient(180deg, #0D353D, #0B3038)',
        panel: 'linear-gradient(160deg, rgba(22,67,74,.96), rgba(12,50,58,.96))',
      },
      boxShadow: {
        glow: '0 0 18px rgba(245, 198, 213, 0.22)',
        'glow-pink': '0 0 26px rgba(233, 155, 184, 0.35)',
        card: '0 8px 30px rgba(0, 0, 0, 0.25), 0 0 14px rgba(245, 198, 213, 0.10)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.7s ease-out both',
      },
    },
  },
  plugins: [],
}
