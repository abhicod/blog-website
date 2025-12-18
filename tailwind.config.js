/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Source Sans 3', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#e8c547',
          hover: '#f0d060',
          soft: 'rgba(232, 197, 71, 0.1)',
        },
        dark: {
          DEFAULT: '#0f0f0f',
          card: '#1a1a1a',
          hover: '#242424',
        }
      }
    },
  },
  plugins: [],
}

