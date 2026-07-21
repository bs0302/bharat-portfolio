import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "accent-hero": "var(--accent-hero)",
        "accent-about": "var(--accent-about)",
        "accent-tech": "var(--accent-tech)",
        "accent-projects": "var(--accent-projects)",
        "accent-journey": "var(--accent-journey)",
        "accent-contact": "var(--accent-contact)",
        "accent-footer": "var(--accent-footer)",
      },
      backgroundColor: {
        "primary": "var(--color-bg-primary)",
        "secondary": "var(--color-bg-secondary)",
        "card": "var(--color-bg-card)",
        "elevated": "var(--color-bg-elevated)",
      },
      textColor: {
        "primary": "var(--color-text-primary)",
        "secondary": "var(--color-text-secondary)",
        "muted": "var(--color-text-muted)",
      },
      borderColor: {
        "border": "var(--color-border)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        anton: ["Anton", "sans-serif"],
      },
      maxWidth: {
        content: "720px",
        layout: "1280px",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      animation: {
        marquee: "marquee 50s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
