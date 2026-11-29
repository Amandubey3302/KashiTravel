/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#6B1F1F',
          50: '#FDF5F5',
          100: '#FBE8E8',
          200: '#F5C6C6',
          300: '#ECA0A0',
          400: '#DB6464',
          500: '#BC3838',
          600: '#8E2525',
          700: '#6B1F1F', // Target Deep Maroon
          800: '#541717',
          900: '#3D0F0F',
          950: '#220808'
        },
        gold: {
          DEFAULT: '#D4A017',
          50: '#FBF8ED',
          100: '#F7F0D5',
          200: '#EFE0A6',
          300: '#E6CF76',
          400: '#DDBB45',
          500: '#D4A017', // Target Gold
          600: '#B58510',
          700: '#8F670B',
          800: '#6C4D08',
          900: '#4A3305'
        },
        saffron: {
          DEFAULT: '#FF9933',
          50: '#FFF7ED',
          100: '#FFEED4',
          200: '#FEDCA9',
          300: '#FDC678',
          400: '#FCB048',
          500: '#FF9933', // Target Saffron
          600: '#E57F18',
          700: '#B85E0C',
          800: '#8B4208',
          900: '#652F05'
        },
        cream: {
          DEFAULT: '#FDF6E3',
          50: '#FFFFFF',
          100: '#FEFCF7',
          200: '#FDF6E3', // Target Cream
          300: '#F7ECC8',
          400: '#F0E0A6',
          500: '#E7D17D'
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}

