import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#FDFCFA",
        brand: {
          black: "#0F172A",
          teal: "#0D9488",
          "teal-dark": "#0F766E",
          "teal-darker": "#115E59",
          "teal-soft": "#E8F5F0",
        },
        surface: {
          DEFAULT: "#F4F1EC",
          soft: "#EDEAE4",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "Arial", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "Segoe UI", "Arial", "sans-serif"],
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "ken-burns": {
          "0%":   { transform: "scale(1) translate(0, 0)" },
          "50%":  { transform: "scale(1.08) translate(-1%, -1%)" },
          "100%": { transform: "scale(1) translate(0, 0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s cubic-bezier(0.25, 1, 0.5, 1) both",
        "ken-burns": "ken-burns 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
