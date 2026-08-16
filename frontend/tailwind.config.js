/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#EC7C22",
        "primary-amber": "#EC7C22",
        "secondary-amber": "#A4510E",
        "dark-bg": "#080808",
        "dark-surface": "#121212",
        "dark-card": "rgba(18, 18, 18, 0.85)",
        "warm-white": "#FFFDFB",
        "inverse-primary": "#ffb787",
        "on-background": "#FFFDFB",
        "surface-container-high": "#1c1c1c",
        "primary-fixed": "#ffdbc9",
        "surface-container-highest": "#242424",
        "surface-container": "#181818",
        "on-surface-variant": "#a3a3a3",
        "outline": "rgba(255, 255, 255, 0.12)",
        "secondary": "#A4510E",
        "background": "#080808",
        "surface": "#121212",
        "error": "#ff5449"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "sidebar-width": "260px",
        "container-max": "1280px",
        "gutter": "24px",
        "margin-desktop": "32px",
        "base": "8px",
        "margin-mobile": "16px"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        inter: ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [],
}
