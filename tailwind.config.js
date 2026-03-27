/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pink: {
          50:  '#FFF1F5',
          100: '#FFE4ED',
          200: '#FFBDD4',
          300: '#FF94B8',
          400: '#FF7FA3',
          500: '#FF5A8A',
          600: '#E8406F',
          700: '#C42D58',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft:  '0 10px 30px rgba(255, 90, 138, 0.12)',
        card:  '0 4px 20px rgba(255, 90, 138, 0.10)',
        hover: '0 16px 40px rgba(255, 90, 138, 0.20)',
      },
      borderRadius: {
        xl2: '20px',
        xl3: '24px',
      },
    },
  },
  plugins: [],
}
