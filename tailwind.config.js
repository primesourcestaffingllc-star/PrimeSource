module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#B11E2D', // Deep red from logo
        'brand-blue': '#5A6B7A', // Slate blue/gray from logo
        'brand-gray': '#23272F', // Dark gray for text
      },
    },
  },
  plugins: [],
}; 