import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Architectural Palette
        gold: {
          DEFAULT: "#B99A55",
          deep: "#96763D",
          soft: "#D8C49A",
          muted: "rgba(185, 154, 85, 0.25)",
        },
        charcoal: {
          DEFAULT: "#141414",
          deep: "#1C1C1C",
          soft: "#262626",
        },
        ivory: {
          DEFAULT: "#F8F6F1",
          warm: "#EDEAE4",
        },
        muted: {
          DEFAULT: "#777570",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-grotesk)", "monospace"],
        "ar-display": ["var(--font-noto-kufi)", "system-ui", "sans-serif"],
        "ar-sans": ["var(--font-ibm-plex-arabic)", "system-ui", "sans-serif"],
      },
      spacing: {
        "section-sm": "clamp(4rem, 8vw, 6rem)",
        "section-md": "clamp(6rem, 11vw, 9.5rem)",
        "section-lg": "clamp(8rem, 14vw, 12rem)",
      },
      transitionTimingFunction: {
        architectural: "cubic-bezier(0.22, 1, 0.36, 1)",
        silk: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
