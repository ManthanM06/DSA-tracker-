/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // The "Midnight Blue" Palette
        dark: {
          bg: "#0B1120", // Deepest background (Main Page)
          card: "#151F32", // Card background (Secondary)
          border: "#1E293B", // Borders
          text: "#94A3B8", // Muted text
          textMain: "#F8FAFC", // Bright text
        },
        primary: "#3B82F6", // The Blue Accent
        primaryHover: "#2563EB",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
