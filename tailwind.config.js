/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#111111",
        gold: "#C9A227",
        "gold-soft": "#E5C158",
        cream: "#FAF7F0",
        "text-gray": "#4A4A4A",
        "light-gray": "#EAEAEA",
        "open-green": "#2E7D32",
        "closed-red": "#C62828",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px rgba(17, 17, 17, 0.06)",
        card: "0 6px 24px rgba(17, 17, 17, 0.08)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
