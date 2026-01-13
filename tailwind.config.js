/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-black': '#0B0F19',
        'accent-blue': '#3B82F6',
        'accent-purple': '#A855F7',
        'neon-blue': '#06B6D4',
        'neon-pink': '#EC4899',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'neon-gradient': 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 50%, #A855F7 100%)',
      },
    },
  },
  plugins: [],
}
