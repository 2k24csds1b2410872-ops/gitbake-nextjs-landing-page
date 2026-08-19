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
        charcoal: {
          DEFAULT: "#0c0c0c",
          light: "#141414",
          card: "#1a1a1a",
          border: "#2a2a2a",
        },
        cream: {
          DEFAULT: "#f5f0e8",
          muted: "#c4bdb3",
          dim: "#8a847a",
        },
        bakery: {
          DEFAULT: "#e8913a",
          light: "#f4a261",
          glow: "#ff9f43",
          dark: "#c4702a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(232, 145, 58, 0.12) 0%, transparent 70%)",
        "card-glow":
          "radial-gradient(ellipse at center, rgba(232, 145, 58, 0.08) 0%, transparent 70%)",
        "cta-glow":
          "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(232, 145, 58, 0.15) 0%, transparent 70%)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "terminal-blink": "blink 1s step-end infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
