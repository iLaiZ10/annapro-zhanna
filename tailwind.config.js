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
          black: '#050505',
          white: '#FFFFFF',
          cream: '#F5F2EA',
          yellow: '#FFC800',
          gray: '#A7A7A7',
          darkgray: '#151515'
        }
      },
      fontFamily: {
        sans: ['Heebo', 'Assistant', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
