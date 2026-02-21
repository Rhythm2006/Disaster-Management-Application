import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        command: {
          bg: "#060a10",
          panel: "#0c1219",
          panelSoft: "#111b28",
          line: "#1a2a3e",
          cyan: "#00d4ff",
          accent: "#3b82f6",
          glow: "#06b6d4",
          emerald: "#10b981",
          purple: "#8b5cf6",
          yellow: "#f59e0b",
          orange: "#f97316",
          red: "#ef4444",
          amber: "#fbbf24"
        }
      },
      fontFamily: {
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        space: ["var(--font-space)", "system-ui", "sans-serif"],
        playfair: ["var(--font-playfair)", "Georgia", "serif"]
      },
      boxShadow: {
        cyanGlow: "0 0 30px rgba(0, 212, 255, 0.25), 0 0 60px rgba(0, 212, 255, 0.1)",
        glassGlow: "0 0 20px rgba(0, 212, 255, 0.12), inset 0 1px 0 rgba(255,255,255,0.05)",
        innerGlow: "inset 0 0 20px rgba(0, 212, 255, 0.06)",
        panelGlow: "0 4px 30px rgba(0, 0, 0, 0.4), 0 0 1px rgba(0, 212, 255, 0.15)",
        emeraldGlow: "0 0 20px rgba(16, 185, 129, 0.3)",
        redGlow: "0 0 20px rgba(239, 68, 68, 0.3)",
        purpleGlow: "0 0 20px rgba(139, 92, 246, 0.3)"
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.9" },
          "100%": { transform: "scale(2.2)", opacity: "0" }
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" }
        },
        expandIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        },
        countUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        livePulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" }
        },
        gradientShift: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" }
        },
        scanLine: {
          "0%": { top: "0%" },
          "100%": { top: "100%" }
        }
      },
      animation: {
        pulseRing: "pulseRing 1.8s infinite",
        fadeInUp: "fadeInUp 0.7s ease-out forwards",
        fadeIn: "fadeIn 0.5s ease-out forwards",
        slideInRight: "slideInRight 0.5s ease-out forwards",
        slideInLeft: "slideInLeft 0.5s ease-out forwards",
        shimmer: "shimmer 2.5s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        glowPulse: "glowPulse 3s ease-in-out infinite",
        expandIn: "expandIn 0.3s ease-out forwards",
        countUp: "countUp 0.5s ease-out forwards",
        livePulse: "livePulse 1.6s ease-in-out infinite",
        gradientShift: "gradientShift 8s ease-in-out infinite",
        scanLine: "scanLine 3s linear infinite"
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))"
      }
    }
  },
  plugins: []
};

export default config;
