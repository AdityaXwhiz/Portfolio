import { Bricolage_Grotesque, JetBrains_Mono, Source_Serif_4 } from "next/font/google";

export const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-display",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

export const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "Cambria", "Times New Roman", "serif"],
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export const fontVariablesClassName = [
  bricolageGrotesque.variable,
  sourceSerif4.variable,
  jetbrainsMono.variable,
].join(" ");
