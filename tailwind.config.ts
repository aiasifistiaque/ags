import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0A5C36",
          hover: "#1A8A56",
          50: "#E8F5EE",
          100: "#C5E4D1",
          200: "#9ED1B0",
          300: "#77BE8F",
          400: "#50AB6E",
          500: "#0A5C36",
          600: "#094F2E",
          700: "#074226",
          800: "#05351E",
          900: "#032816",
        },
        accent: {
          DEFAULT: "#F5A623",
          light: "#F7BA52",
          dark: "#D4890A",
        },
        bg: {
          DEFAULT: "#FAFAF8",
        },
        surface: "#FFFFFF",
        muted: "#6B7280",
        border: "#E5E7EB",
      },
      fontFamily: {
        heading: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
