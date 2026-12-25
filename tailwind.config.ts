import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      white: "#ffffff",
      black: "#000000",
      gray: "#242424",
      ink: "#15121b",
      transparent: "transparent",
      "sakura-1": "#FFDCDC",
      "sakura-2": "#FFA7A6",
      "sakura-3": "#F25477",
      "sakura-4": "#EC275F",
    },
    extend: {
      fontFamily: { pixel: ["var(--font-jersey)", "monospace"] },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
