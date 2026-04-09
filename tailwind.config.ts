import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F0F0E",
        paper: "#F5F1EA",
        "paper-dim": "#EBE5D8",
        rust: "#FF4B1F",
        "rust-deep": "#D63C15",
        smoke: "#1A1A18",
        "smoke-2": "#252521",
        "smoke-3": "#35342E",
        bone: "#C9C2B0",
        hairline: "rgba(245, 241, 234, 0.12)",
        "hairline-ink": "rgba(15, 15, 14, 0.12)",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem, 9vw, 8.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.0", letterSpacing: "-0.03em" }],
        "metric": ["clamp(4rem, 12vw, 10rem)", { lineHeight: "0.85", letterSpacing: "-0.05em" }],
      },
      animation: {
        "draw-line": "drawLine 1.2s cubic-bezier(0.65, 0, 0.35, 1) forwards",
        "fade-up": "fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "grain-shift": "grain 8s steps(10) infinite",
      },
      keyframes: {
        drawLine: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        grain: {
          "0%,100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-5%,-10%)" },
          "30%": { transform: "translate(3%,-15%)" },
          "50%": { transform: "translate(12%,9%)" },
          "70%": { transform: "translate(9%,4%)" },
          "90%": { transform: "translate(-1%,7%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
