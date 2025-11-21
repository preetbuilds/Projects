import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: "#111111",
        "accent-surface": "#1A1A1A",
        border: "#2A2A2A",
        primary: {
          DEFAULT: "#00D9FF",
          hover: "#00B8DB",
        },
        "gradient-end": "#0084FF",
        text: {
          primary: "#FFFFFF",
          secondary: "#8B8B8B",
          tertiary: "#4A4A4A",
        },
        success: "#00FF88",
        warning: "#FFB800",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      fontSize: {
        h1: ["96px", { lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "600" }],
        h2: ["72px", { lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "600" }],
        h3: ["56px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        h4: ["32px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "500" }],
        body: ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        small: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        tiny: ["11px", { lineHeight: "1.4", fontWeight: "400" }],
      },
      backdropBlur: {
        xl: "24px",
      },
      transitionDuration: {
        "200": "200ms",
        "300": "300ms",
        "400": "400ms",
      },
      transitionTimingFunction: {
        ease: "ease",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2s infinite",
        "spin-slow": "spin 20s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
