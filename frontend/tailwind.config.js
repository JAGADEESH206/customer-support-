/** @type {import('tailwindcss').config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["SF Mono", "mono"],
      },
      colors: {
        primary: {
          DEFAULT: "#3b82f6",
          50: "#eff6ff",
          100: "#e0f2fe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#0891b2",
          600: "#0e8aad",
          700: "#0f84ad",
          800: "#107d8f",
          900: "#117a8e",
        },
        secondary: {
          DEFAULT: "#10b981",
        },
      }
    },
  },
  plugins: [],
}