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
        primary: "#2F5D3A",
        accent: "#F26522",
        background: "#F5F1EB",
        text: "#1E1E1E",
        card: "#FFFFFF",
        // Turuncu tonları
        orange: {
          50: "#FFF5F0",
          100: "#FFE5D9",
          200: "#FFD4C2",
          300: "#FFB899",
          400: "#FF9C70",
          500: "#F26522",
          600: "#D95A1E",
          700: "#C04F1A",
          800: "#A74416",
          900: "#8E3912",
        },
        // Yeşil tonları
        green: {
          50: "#DCEFE3",
          100: "#C8E0D0",
          200: "#B4D1BD",
          300: "#99B5A3",
          400: "#70957E",
          500: "#2F5D3A",
          600: "#274D30",
          700: "#1F3D26",
          800: "#172D1C",
          900: "#0F1D12",
        },
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "Playfair Display", "serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
