import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f1f5f1",
          100: "#dde8dd",
          200: "#bcd2bc",
          300: "#93b593",
          400: "#6b9470",
          500: "#4d7651",
          600: "#395c3d",
          700: "#2d4a31",
          800: "#1f3522",
          900: "#15241a",
          950: "#0b140e",
        },
        sage: {
          50: "#f4f6f3",
          100: "#e6ebe2",
          200: "#cdd8c6",
          300: "#aec1a3",
          400: "#8ea680",
          500: "#718c62",
          600: "#59704c",
          700: "#46593d",
          800: "#394634",
          900: "#2f392c",
        },
        sand: {
          50: "#fbfaf7",
          100: "#f6f3ec",
          200: "#ece5d5",
          300: "#ddd1b4",
          400: "#c7b78c",
        },
        ink: {
          900: "#1b1f1c",
          800: "#272d28",
          700: "#394035",
          600: "#4c544a",
          500: "#636b60",
          400: "#838a7f",
          300: "#a8ada3",
          200: "#cbcec6",
          100: "#e7e8e2",
          50: "#f4f5f1",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-source-serif)", "ui-serif", "Georgia", "serif"],
      },
      borderRadius: {
        xl: "0.875rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(27,31,28,0.04), 0 1px 10px rgba(27,31,28,0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
