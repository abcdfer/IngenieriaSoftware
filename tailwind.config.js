/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0B0F19",
        surface: "#121826",
        accent: {
          DEFAULT: "#3DA9FC",
          hover: "#53b4fe",
          muted: "rgba(61, 169, 252, 0.15)",
        },
        cyanAccent: {
          DEFAULT: "#3DA9FC",
          hover: "#53b4fe",
          muted: "rgba(61, 169, 252, 0.15)",
        },
        heading: "#F2F4F7",
        body: "#B6BDC7",
        borderGlass: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        heading: ["Montserrat", "Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      animation: {
        "edge-glow": "edgeGlow 4s ease-in-out infinite alternate",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        edgeGlow: {
          "0%": { borderColor: "rgba(61, 169, 252, 0.2)", boxShadow: "0 0 15px rgba(61, 169, 252, 0.1)" },
          "100%": { borderColor: "rgba(61, 169, 252, 0.8)", boxShadow: "0 0 25px rgba(61, 169, 252, 0.3)" },
        },
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        accentGlow: "0 0 25px rgba(61, 169, 252, 0.4)",
        cyanGlow: "0 0 25px rgba(61, 169, 252, 0.4)",
      },
    },
  },
  plugins: [],
};
