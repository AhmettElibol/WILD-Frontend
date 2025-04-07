/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
      'primary-blue': '#3982F0',
        'primary-darkblue': '#101730',
        'secondary-gray': '#5e728a'
      },
    },
  },
  plugins: [],
}
