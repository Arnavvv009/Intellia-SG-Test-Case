import defaultConfig from 'tailwindcss/defaultConfig';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        amber: '#fbbf24',
        orange: '#f97316',
      },
      fontFamily: {
        display: ["'Nunito'", 'sans-serif'],
        body: ["'Poppins'", 'sans-serif'],
      },
    },
  },
  plugins: [],
};
