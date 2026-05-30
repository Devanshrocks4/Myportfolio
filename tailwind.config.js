/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  darkMode: 'class', // class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: "#FAFAF0", // Light golden white
        "primary-dark": "#4A3B2C", // Dark silver brown
        secondary: "#E6D5B8", // Light golden accent
        "secondary-light": "#8B7355", // Lighter brown
        tertiary: "#3D3022", // Darker brown
        "black-100": "#2A2118", // Very dark brown
        "black-200": "#1A140E", // Deepest brown
        "white-100": "#FFF8E7", // Warm white
      },
      boxShadow: {
        card: "0px 35px 120px -15px #2A2118",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-light": "url('/src/assets/hero-light.jpg')",
        "hero-dark": "url('/src/assets/hero-dark.png')",
      },
    },
  },
  plugins: [],
};
