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
        brand: {
          50: "#f2f9ff",
          100: "#e0f0ff",
          200: "#b9ddff",
          300: "#83c3ff",
          400: "#4aa6ff",
          500: "#1f89ff",
          600: "#0e6eed",
          700: "#0b56c3",
          800: "#0f4699",
          900: "#123d7d",
        },
        success: "#1ABC9C",
        warning: "#F39C12",
        danger: "#E74C3C",
        neutral: {
          25: "#FCFCFD",
          50: "#F9FAFB",
          100: "#F2F4F7",
          200: "#EAECF0",
          300: "#D0D5DD",
          400: "#98A2B3",
          500: "#667085",
          600: "#475467",
          700: "#344054",
          800: "#1D2939",
          900: "#101828",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "\"Segoe UI\"",
          "sans-serif",
        ],
        display: ["var(--font-sora)", "Sora", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 45px -20px rgba(15, 70, 153, 0.35)",
        soft: "0 12px 40px -16px rgba(16, 24, 40, 0.4)",
      },
      animation: {
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
      },
      keyframes: {
        pulseSubtle: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.8 },
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms")({
      strategy: "class",
    }),
  ],
};

export default config;
