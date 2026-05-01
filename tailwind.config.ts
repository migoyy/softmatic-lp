import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep navy / brand palette
        ink: {
          DEFAULT: "#0A1628",
          50: "#EEF2F7",
          100: "#D4DEEC",
          200: "#A6B7CF",
          300: "#7991B3",
          400: "#4D6B96",
          500: "#2A4A7A",
          600: "#1A3358",
          700: "#11243F",
          800: "#0A1628",
          900: "#050B17",
        },
        brand: {
          DEFAULT: "#1E5BFF",
          50: "#EAF1FF",
          100: "#D2E0FF",
          200: "#A4C0FF",
          300: "#76A1FF",
          400: "#4881FF",
          500: "#1E5BFF",
          600: "#1547D6",
          700: "#0E36AD",
          800: "#082684",
          900: "#04185C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.2), 0 8px 24px -8px rgba(0,0,0,0.4)",
        lift: "0 4px 8px -2px rgba(0,0,0,0.3), 0 24px 48px -16px rgba(0,0,0,0.6)",
        glow: "0 0 0 1px rgba(30,91,255,0.25), 0 16px 48px -12px rgba(30,91,255,0.55)",
      },
      backgroundImage: {
        "grid-dark":
          "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(30,91,255,0.25) 0%, rgba(5,11,23,0) 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.6" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        "spin-slow": "spin-slow 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
