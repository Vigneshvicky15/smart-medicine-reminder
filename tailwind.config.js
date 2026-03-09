/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#f0f7ff",
          100: "#e0efff",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1e40af",
        },
        accent: {
          100: "#fdf2ff",
          500: "#ec4899",
        },
        success: {
          500: "#16a34a",
        },
        danger: {
          500: "#ef4444",
        },
        surface: "#0f172a0d",
      },
    },
  },
  plugins: [],
};

