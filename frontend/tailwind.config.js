/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1D4ED8"
        },
        secondary: {
          DEFAULT: "#16A34A"
        },
        accent: {
          DEFAULT: "#F97316"
        }
      }
    }
  },
  plugins: []
};

