/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alpha: {
          900: '#0f172a', // Slate 900
          800: '#1e293b', // Slate 800
          500: '#64748b', // Slate 500
          gold: '#f59e0b', // Amber 500
          accent: '#0ea5e9', // Sky 500
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}