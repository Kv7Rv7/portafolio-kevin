import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101A22", ink2: "#18262F", paper: "#DCE2E4", paper2: "#C6D0D4",
        graphite: "#51616B", luminol: "#5CE1D6", stamp: "#B3262E", tag: "#C99A2E",
      },
      fontFamily: {
        title: ["var(--font-title)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        type: ["var(--font-type)", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
