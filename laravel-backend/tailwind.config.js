/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/js/**/*.{jsx,js}",
    "./resources/views/**/*.blade.php",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0052CC',
        secondary: '#2C3E50',
      },
      fontFamily: {
        sans: [
          'system-ui',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
