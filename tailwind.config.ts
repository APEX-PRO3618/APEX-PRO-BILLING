import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        foreground: "#0F172A",
        sidebar: {
          DEFAULT: "#0F111A",
          hover: "#181B29",
          active: "#23283B",
          border: "#1E2235",
          muted: "#8A94A6",
        },
        brand: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          500: "#4F46E5",
          600: "#4338CA",
          700: "#3730A3",
        },
        status: {
          paid: {
            bg: "#ECFDF5",
            text: "#059669",
            border: "#A7F3D0",
            dot: "#10B981",
          },
          sent: {
            bg: "#FFFBEB",
            text: "#D97706",
            border: "#FDE68A",
            dot: "#F59E0B",
          },
          draft: {
            bg: "#F1F5F9",
            text: "#475569",
            border: "#E2E8F0",
            dot: "#94A3B8",
          },
          overdue: {
            bg: "#FEF2F2",
            text: "#DC2626",
            border: "#FECACA",
            dot: "#EF4444",
          },
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.04)",
        card: "0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -2px rgba(15, 23, 42, 0.03)",
        elevated: "0 12px 30px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
