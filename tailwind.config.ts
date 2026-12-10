import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Obsidian void — the canvas
        obsidian: {
          DEFAULT: "#040407",
          surface: "#06060A",
          glass: "rgba(255, 255, 255, 0.03)",
          glassBorder: "rgba(255, 255, 255, 0.08)",
        },
        // Titanium white — primary text
        titanium: {
          DEFAULT: "#F4F4F6",
          muted: "#B0B0B5",
          subtle: "#8A8F98",
        },
        // Bioluminescent accents
        cyan: {
          DEFAULT: "#00F0FF",
          glow: "rgba(0, 240, 255, 0.15)",
          dim: "#00C8D4",
        },
        amber: {
          DEFAULT: "#FFB800",
          glow: "rgba(255, 184, 0, 0.15)",
          dim: "#D49400",
        },
        // Slate — secondary text
        slate: {
          DEFAULT: "#8A8F98",
          dark: "#6B707A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "Space Grotesk", "Inter", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        // Subtle grid overlay
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)",

        // Noise texture
        "noise-texture":
          "url('https://www.transparenttextures.com/patterns/stardust.png')",
      },
      backgroundSize: {
        grid: "40px 40px",
        noise: "2px 2px",
      },
      boxShadow: {
        // Glassmorphism glow
        "glass-lg":
          "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        "glass-md":
          "0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        "glass-sm":
          "0 2px 8px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        // Cyan glow
        "cyan-glow": "0 0 40px rgba(0, 240, 255, 0.15)",
        // Amber glow
        "amber-glow": "0 0 40px rgba(255, 184, 0, 0.15)",
        // Neon edge
        "neon-edge": "0 0 15px rgba(0, 240, 255, 0.3)",
      },
      animation: {
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "glow-cycle": "glow-cycle 4s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "glow-cycle": {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(0, 240, 255, 0.1)",
          },
          "50%": {
            boxShadow: "0 0 30px rgba(0, 240, 255, 0.3)",
          },
        },
      },
      borderRadius: {
        glass: "16px",
        "glass-lg": "24px",
      },
    },
  },
  plugins: [],
};

export default config;
