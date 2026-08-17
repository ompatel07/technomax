/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0a0908',
          panel: '#130f0c',
          card: '#170f0b',
          border: '#2b1c12',
        },
        brand: {
          orange: '#f2660f',
          orangeLight: '#ff8a3d',
          orangeDark: '#c2470a',
          red: '#e0311f',
          blue: '#1e5fae',
        },
        ink: {
          DEFAULT: '#ffffff',
          muted: '#a8a29a',
          faint: '#6b645c',
        },
      },
      fontFamily: {
        heading: ['"Oswald"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(90deg, #f2660f 0%, #ff8a3d 100%)',
        'text-gradient': 'linear-gradient(90deg, #ffffff 0%, #ff8a3d 100%)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        fadeIn: 'fadeIn 0.9s ease forwards',
      },
    },
  },
  plugins: [],
}
