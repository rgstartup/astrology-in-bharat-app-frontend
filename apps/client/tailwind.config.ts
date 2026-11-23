import type { Config } from "tailwindcss";

const config: Config = {
  important: true,
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/features/**/*.{js,ts,jsx,tsx}",
    "./src/libs/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        premium: "0 4px 20px rgba(0, 0, 0, 0.08)",
        "premium-hover": "0 10px 30px rgba(0, 0, 0, 0.12)",
        gold: "0 4px 15px rgba(212, 175, 55, 0.2)",
        saffron: "0 4px 15px rgba(255, 107, 0, 0.2)",
        "saffron-hover": "0 8px 25px rgba(255, 107, 0, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
