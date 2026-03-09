/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#020203', // User requested dark background
          800: '#0f0f12', // Slightly lighter for cards
          700: '#1a1a20', // Borders and hovers
        },
        primary: {
          500: '#F4D35E', // User requested primary yellow
          400: '#f6de8a', // Lighter variant for hovers
        },
        accent: {
          500: '#EBEBD3', // User requested beige accent
        },
        slate: {
          100: '#ffffff',
          200: '#EBEBD3', // User requested light color mapped to main text
          300: '#d5d5c0',
          400: '#a3a391',
          500: '#737365',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
