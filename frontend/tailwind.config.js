/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FAF9F5",
          elevated: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#14171C",
          muted: "#5B6270",
        },
        navy: {
          DEFAULT: "#0A0D12",
          elevated: "#11151C",
        },
        mist: {
          DEFAULT: "#ECEEF2",
          muted: "#8A92A3",
        },
        line: {
          light: "#DEDFE3",
          dark: "#232938",
        },
        blueprint: {
          50: "#EEF1FF",
          100: "#DCE3FF",
          300: "#9CADFF",
          400: "#6E8BFF",
          500: "#3554FF",
          600: "#2F4BFF",
          700: "#2238D6",
        },
        copper: {
          300: "#FFC79E",
          400: "#FFA45C",
          500: "#FF7A33",
          600: "#E8631F",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(rgba(20,23,28,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(20,23,28,0.06) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        blink: {
          "50%": { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};
