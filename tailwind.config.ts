import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blueprint: {
          bg: "#0a1220",
          text: "#eaf0f6",
          muted: "#8b9bb8",
          spark: "#ff9142",
          sparkSoft: "#ffc978",
          circuit: "#6fe3d6",
          panel: "rgba(10, 18, 32, 0.72)",
          line: "rgba(111, 227, 214, 0.18)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        panel: "0 0 0 1px rgba(111, 227, 214, 0.14), 0 24px 60px rgba(4, 10, 20, 0.55)",
        glow: "0 0 40px rgba(255, 145, 66, 0.18)",
      },
      backgroundImage: {
        "blueprint-grid":
          "linear-gradient(rgba(111,227,214,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(111,227,214,0.08) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(circle at top, rgba(255,145,66,0.16), transparent 34%), radial-gradient(circle at bottom right, rgba(111,227,214,0.12), transparent 26%)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.92)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        traceGlow: {
          "0%": { offsetDistance: "0%" },
          "100%": { offsetDistance: "100%" },
        },
        gridFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
        gridFloat: "gridFloat 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
