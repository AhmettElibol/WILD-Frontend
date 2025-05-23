/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      sans: ['Open-Sans', 'sans-serif'],
      orbitron: ['Orbitron', 'sans-serif'],
      inter: ['Inter', 'sans-serif'],
    },
    extend: {
      colors: {
      'primary-blue': '#3982F0',
        'primary-darkblue': '#101730',
        'secondary-gray': '#5E728A'
      },
    },
  },
  plugins: [],
}
