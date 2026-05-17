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
          DEFAULT: "#1c1917",
          hover: "#292524",
          light: "#f5f5f4",
        },
        accent: {
          DEFAULT: "#E8A020",
          dark: "#C68B10",
          light: "#FEF6E7",
        },
        bg: {
          DEFAULT: "#F8F7F4",
        },
        surface: "#FFFFFF",
        muted: "#8C8680",
        border: "#E5E0D8",
      },
      fontFamily: {
        heading: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      fontSize: {
        "2xs": ["11px", { lineHeight: "1.5", letterSpacing: "0.05em" }],
      },
      letterSpacing: {
        widest: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;
