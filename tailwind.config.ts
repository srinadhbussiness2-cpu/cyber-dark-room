import type { Config } from "tailwindcss";

// Dark "darkroom" theme. Token names are kept from the original light design so
// page markup does not change; app/globals.css remaps the few utilities whose
// role flips on a dark background (e.g. text-navy is light text, bg-white is a panel).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#070c11", 800: "#0b131a", 700: "#101b24" },
        brand: { DEFAULT: "#00ff9c", dark: "#00e68f", darker: "#5dffbe", tint: "#04241a" },
        blood: { DEFAULT: "#ff2a4d", dark: "#b3122f" },
        void: "#030507",
        mist: "#081016",
        ink: "#c2d4cc",
        muted: "#8aa098",
        line: "#15302a",
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      maxWidth: { page: "72rem" },
      boxShadow: { card: "0 0 0 1px rgba(0,255,156,0.04), 0 10px 30px rgba(0,0,0,0.45)" },
    },
  },
  plugins: [],
};
export default config;
