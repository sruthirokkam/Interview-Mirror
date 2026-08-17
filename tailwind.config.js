/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "1.5rem",
        xl: "2rem",
      },
    },
    extend: {
      colors: {
        surface: "#1b1430",
        "surface-soft": "#211738",
        "surface-elevated": "#2a1e44",
        accent: "#a78bfa",
        "accent-soft": "#c4b5fd",
        "accent-rose": "#f9a8d4",
        "accent-cream": "#fde9d3",
        "accent-sage": "#bde3c6",
        border: "rgba(216, 180, 254, 0.18)",
      },
      fontFamily: {
        sans: ['"Manrope"', '"Segoe UI"', "sans-serif"],
        display: ['"Sora"', '"Manrope"', "sans-serif"],
      },
      boxShadow: {
        panel: "0 20px 60px rgba(76, 29, 149, 0.22)",
        glow: "0 0 0 1px rgba(196, 181, 253, 0.35), 0 20px 50px rgba(167, 139, 250, 0.18)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(244, 114, 182, 0.14), transparent 28%), radial-gradient(circle at 80% 0%, rgba(253, 224, 71, 0.08), transparent 30%), radial-gradient(circle at 20% 100%, rgba(167, 139, 250, 0.18), transparent 35%), linear-gradient(rgba(251, 207, 232, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(196, 181, 253, 0.08) 1px, transparent 1px)",
        "panel-soft":
          "linear-gradient(160deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02))",
      },
      backgroundSize: {
        "hero-grid": "auto, auto, auto, 48px 48px, 48px 48px",
      },
    },
  },
  plugins: [],
};
