import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pitch: { DEFAULT:"#0A0600", 800:"#120D00", 700:"#1A1400", 600:"#241C00", 500:"#2E2400" },
        honey: { light:"#FDE68A", DEFAULT:"#F59E0B", dark:"#D97706", deeper:"#B45309" },
        amber: {
          50:"#fffbeb",100:"#fef3c7",200:"#fde68a",300:"#fcd34d",
          400:"#fbbf24",500:"#f59e0b",600:"#d97706",700:"#b45309",
          800:"#92400e",900:"#78350f",950:"#451a03",
        },
      },
      fontFamily: {
        display: ["'Bebas Neue'", "cursive"],
        body:    ["'DM Sans'",    "sans-serif"],
      },
      maxWidth: { "8xl":"88rem", "9xl":"96rem" },
      screens:  { "2xl":"1400px" },
    },
  },
  plugins: [],
};
export default config;
