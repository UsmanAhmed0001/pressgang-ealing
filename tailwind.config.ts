import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        navy: {
          DEFAULT: "#0A1628",
          mid: "#1E3A5F",
          light: "#2D5080",
        },
        gold: {
          DEFAULT: "#C8A96E",
          dark: "#b89357",
          light: "#e8c87c",
        },
        offwhite: "#F9F7F4",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "spin-slow-rev": {
          to: { transform: "rotate(-360deg)" },
        },
        "progress-fill": {
          from: { width: "0%" },
          to: { width: "65%" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
      },
      animation: {
        ticker: "ticker 28s linear infinite",
        "float-y": "float-y 6.5s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        "spin-slow-rev": "spin-slow-rev 35s linear infinite",
        "progress-fill": "progress-fill 1.4s 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        blink: "blink 1.5s infinite",
      },
      boxShadow: {
        gold: "0 8px 24px rgba(200, 169, 110, 0.25)",
        "gold-lg": "0 16px 40px rgba(200, 169, 110, 0.4)",
        navy: "0 8px 24px rgba(10, 22, 40, 0.2)",
      },
      backdropBlur: {
        xs: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
