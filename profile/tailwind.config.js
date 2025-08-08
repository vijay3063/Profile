// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      animation: {
        gradientSlide: 'gradientSlide 6s ease infinite',
        float: 'float 3s ease-in-out infinite', // ✅ Added float animation
      },
      keyframes: {
        gradientSlide: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      fontFamily: {
        cursive: ['"Great Vibes"', 'cursive'], // ✅ Added custom font
      },
    },
  },
  plugins: [],
};
