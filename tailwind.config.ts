import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--bg-canvas) / <alpha-value>)",
        surface: "rgb(var(--bg-surface) / <alpha-value>)",
        "surface-subtle": "rgb(var(--bg-surface-subtle) / <alpha-value>)",
        "band-dark": "rgb(var(--bg-band-dark) / <alpha-value>)",
        "band-dark-surface": "rgb(var(--bg-band-dark-surface) / <alpha-value>)",
        ink: "rgb(var(--text-primary) / <alpha-value>)",
        "ink-muted": "rgb(var(--text-secondary) / <alpha-value>)",
        "ink-on-dark": "rgb(var(--text-on-dark) / <alpha-value>)",
        "ink-on-dark-muted": "rgb(var(--text-on-dark-muted) / <alpha-value>)",
        hairline: "rgb(var(--border-hairline) / <alpha-value>)",
        "hairline-strong": "rgb(var(--border-strong) / <alpha-value>)",
        "hairline-on-dark": "rgb(var(--border-on-dark) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-hover": "rgb(var(--accent-hover) / <alpha-value>)",
        "accent-contrast": "rgb(var(--accent-contrast) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
        danger: "rgb(var(--danger-text) / <alpha-value>)",
        "danger-bg": "rgb(var(--danger-bg) / <alpha-value>)",
        "danger-border": "rgb(var(--danger-border) / <alpha-value>)",
        success: "rgb(var(--success-text) / <alpha-value>)",
        "success-bg": "rgb(var(--success-bg) / <alpha-value>)",
        "success-border": "rgb(var(--success-border) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        hero: [
          "clamp(2.75rem, 8vw, 6rem)",
          { lineHeight: "0.96", letterSpacing: "-0.035em" },
        ],
        statement: [
          "clamp(2.125rem, 5.2vw, 4.25rem)",
          { lineHeight: "1.02", letterSpacing: "-0.035em" },
        ],
        section: [
          "clamp(2rem, 4.2vw, 3.375rem)",
          { lineHeight: "1.06", letterSpacing: "-0.03em" },
        ],
        editorial: [
          "clamp(1.625rem, 3vw, 2.5rem)",
          { lineHeight: "1.12", letterSpacing: "-0.025em" },
        ],
        body: ["1.125rem", { lineHeight: "1.68" }],
      },
      maxWidth: {
        container: "1200px",
        prose: "65ch",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      spacing: {
        18: "4.5rem", // 72px (8px scale)
        22: "5.5rem", // 88px (8px scale)
        26: "6.5rem", // 104px (8px scale)
        30: "7.5rem", // 120px (8px scale)
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
