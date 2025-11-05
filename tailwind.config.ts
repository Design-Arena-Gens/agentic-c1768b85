import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f3ff",
          100: "#ede6ff",
          200: "#d6c7ff",
          300: "#b49aff",
          400: "#9370ff",
          500: "#6e41ff",
          600: "#582ddf",
          700: "#4423ad",
          800: "#31197b",
          900: "#1f0f4a"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Poppins", "sans-serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"]
      },
      boxShadow: {
        card: "0 25px 50px -12px rgba(56, 23, 147, 0.15)"
      }
    }
  },
  plugins: []
};

export default config;
