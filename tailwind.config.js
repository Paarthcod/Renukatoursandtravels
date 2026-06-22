/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8D4F0B",
        secondary: "#D68A45",
        tertiary: "#53634F",
        "text-dark": "#241915",
        "bg-warm": "#F2E4DE",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        headings: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
}
