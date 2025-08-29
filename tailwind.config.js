/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      extend: {
  colors: {
    charcoal: {
      800: '#333333',
      700: '#4d4d4d',
      600: '#666666'
    },
    gold: {
      400: '#facc15',
      500: '#eab308'
    }
  }

      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      }
    },
  },
  plugins: [],
};