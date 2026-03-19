/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'natural-beige': '#F5F5DC',
        'natural-sand': '#E5D3B3',
        'natural-brown': '#8B5A2B',
        'natural-green': '#4A5D23',
        'dark-brown': '#4E342E',
        'leaf-green': '#2E7D32',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
