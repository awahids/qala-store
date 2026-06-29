import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Theme: Ocean Depths — Deep Navy #1a2332, Teal #2d8b8b, Seafoam #a8dadc, Cream #f1faee
        brand: {
          50: "#eef6f6",
          100: "#d3e8e8",
          200: "#a8dadc", // seafoam
          300: "#79c4c5",
          400: "#4ba6a7",
          500: "#2d8b8b", // teal accent
          600: "#257374",
          700: "#205d5e",
          800: "#1d4a4b",
          900: "#143033",
        },
        navy: "#1a2332",
        seafoam: "#a8dadc",
        cream: "#f1faee",
        ink: "#1a2332", // deep navy
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 2px 12px -2px rgba(28,26,23,0.08)",
        cardhover: "0 12px 30px -8px rgba(28,26,23,0.18)",
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
