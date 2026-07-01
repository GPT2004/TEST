/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a73e8',
          hover: '#1e53ba',
        },
        ink: {
          900: '#09090b', // nền dark
          800: '#1a1a1e', // nền dark phụ
          200: '#e5e5e7', // border light
          100: '#f5f5f7', // nền light phụ
          50: '#ffffff',  // nền light
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
