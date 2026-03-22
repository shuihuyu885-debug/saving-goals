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
        bg: "#0F0F14",
        card: "#1A1B22",
        card2: "#21222C",
        border: "#2A2B36",
        "primary-start": "#6C2BFF",
        "primary-end": "#4A6CFF",
        "accent-light": "#A78BFF",
        success: "#4ADE80",
        "text-primary": "#FFFFFF",
        "text-secondary": "#A1A1AA",
        "text-tertiary": "#52525B",
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "20px",
        "4xl": "24px",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "primary-gradient": "linear-gradient(to right, #6C2BFF, #4A6CFF)",
        "primary-gradient-diag": "linear-gradient(135deg, #6C2BFF, #4A6CFF)",
        "goal-card-gradient": "linear-gradient(135deg, #1E1230 0%, #0F0F14 100%)",
        "hero-gradient": "linear-gradient(180deg, #6C2BFF22 0%, transparent 100%)",
      },
      boxShadow: {
        "purple-glow": "0 4px 24px rgba(108, 43, 255, 0.4)",
        "purple-glow-sm": "0 2px 12px rgba(108, 43, 255, 0.3)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 3s linear infinite",
        "countdown": "countdown 1s linear",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
