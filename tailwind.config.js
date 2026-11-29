/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#27442B',
          foreground: '#9EBC82',
        },
        secondary: {
          DEFAULT: '#567A5A',
          foreground: '#0D1A0E',
        },
        accent: {
          DEFAULT: '#567A5A',
          foreground: '#0D1A0E',
        },
        background: '#ffffff',
        foreground: '#0D1A0E',
        muted: '#9EBC82',
        border: '#567A5A',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
