/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#121212",
        paper: "#ece3cd",
        ink: "#cfc6b0",
        tech: "#38d9f5",
        muted: "#9a9484",
        surface: "#1a1a1a",
        stroke: "#2c2c2c",
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Anton"', "Impact", "sans-serif"],
        mono: ['"Hanken Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Anton"', "Impact", "sans-serif"],
        editorial: ['"Instrument Serif"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
