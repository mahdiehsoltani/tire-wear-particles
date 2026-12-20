import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-canvas)",
        surface: "var(--color-surface)",
        accent: {
          DEFAULT: "var(--color-accent)",
          muted: "var(--color-accent-muted)",
        },
        bio: {
          cyan: "var(--color-bio-cyan)",
          emerald: "var(--color-bio-emerald)",
          amber: "var(--color-bio-amber)",
          rose: "var(--color-bio-rose)",
        },
        border: "var(--color-border)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      height: {
        screen: "100vh",
        dvh: "100dvh",
      },
      minHeight: {
        screen: "100vh",
        dvh: "100dvh",
      },
      backgroundImage: {
        "cinematic-grid":
          "linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)",
        "cinematic-radial":
          "radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.13), transparent 60%)",
        "bio-confocal":
          "radial-gradient(circle at 20% 25%, rgba(16, 185, 129, 0.12), transparent 45%), radial-gradient(circle at 80% 75%, rgba(34, 211, 238, 0.14), transparent 50%), radial-gradient(circle at 55% 45%, rgba(245, 158, 11, 0.06), transparent 55%)",
      },
      backgroundSize: {
        "grid-sm": "32px 32px",
        "grid-md": "64px 64px",
      },
    },
  },
  plugins: [],
};

export default config;