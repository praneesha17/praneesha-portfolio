/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#FAF6F0',
          200: '#F3ECE2',
          300: '#E8DDD0',
        },
        blush: {
          50: '#FCF5F6',
          100: '#F7E7EA',
          200: '#EED1D7',
          300: '#DFB2BC',
          400: '#C98A98',
          500: '#B06A7A',
        },
        lavender: {
          50: '#F8F6FB',
          100: '#EEE9F5',
          200: '#DDD5EA',
          300: '#C3B5D9',
          400: '#9F8DBF',
          500: '#7D69A1',
        },
        charcoal: {
          50: '#F5F4F5',
          200: '#D4CFD3',
          400: '#8F868D',
          600: '#5D555C',
          700: '#3D373C',
          800: '#2A252A',
          900: '#1D191D',
          950: '#141114',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(42, 37, 42, 0.08)',
        'soft-lg': '0 20px 50px -15px rgba(42, 37, 42, 0.12)',
        glow: '0 0 40px -10px rgba(201, 138, 152, 0.25)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
