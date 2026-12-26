export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wine: {
          950: '#211A1B',
          900: '#321C25',
          800: '#582E3B',
          500: '#A66B70',
        },
        champagne: '#D8C2A0',
        ivory: '#F6F0E8',
        card: '#FFFCF8',
      },
      fontFamily: {
        sans: ['Manrope', 'DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
};
