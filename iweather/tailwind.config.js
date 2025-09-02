/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0b0e12",
        card: "#12161c",
        accent: {
          DEFAULT: "#4cc9f0",
          muted: "#2a9d8f"
        }
      },
      boxShadow: {
        card: "0 2px 16px rgba(0,0,0,0.4)",
      }
    },
  },
  plugins: [],
}

