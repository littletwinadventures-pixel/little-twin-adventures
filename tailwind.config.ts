import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFBF5",
          100: "#FFF5E6",
          200: "#FFECCF"
        },
        tealsoft: {
          50: "#E7F7F5",
          100: "#CFF1EC",
          600: "#1F9E97"
        },
        navyink: {
          900: "#0B1F2A",
          700: "#163245"
        },
        blush: {
          50: "#FFF0F2",
          100: "#FFE3E7",
          500: "#FF7A8A"
        },
        skysoft: {
          50: "#EEF6FF",
          100: "#DAEBFF",
          500: "#5DA8FF"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(11, 31, 42, 0.08)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      }
    }
  },
  plugins: []
} satisfies Config;

