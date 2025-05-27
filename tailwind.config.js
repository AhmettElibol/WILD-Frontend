/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./shared/**/*.{js,ts,jsx,tsx,mdx}",
    "./widgets/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      sans: ['Open-Sans', 'sans-serif'],
      orbitron: ['Orbitron', 'sans-serif'],
      inter: ['Inter', 'sans-serif'],
    },
    extend: {
      keyframes: {
        smoke: {
          '0%, 100%': { transform: 'translateY(0)', opacity: 0.9 },
          '50%': { transform: 'translateY(-10px)', opacity: 1 },
        },
      },
      animation: {
        smoke: 'smoke 8s ease-in-out infinite',
      },
      colors: {
        'primary-blue': '#3982F0',
        'card-bg': '#1A1F2D',
        'card-lighter-bg': '#242C43',
        'primary-darkblue': '#101730',
        'custom-yellow': '#FFC452',
        'text-dark-gray': '##333D59',
        'text-light-gray': '#5E728A',
        'custom-cyan': '#00C4CC',
        'custom-blue': '#0084FF',
      },
    },
  },
  plugins: [],
}
