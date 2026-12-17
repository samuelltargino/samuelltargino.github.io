/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Inter", "Segoe UI", "Roboto", "sans-serif"]
      },
      colors: {
        canvas: "#0b0d10",
        surface: "#161a20",
        stroke: "#242a33",
        ink: "#eef1f5",
        muted: "#97a1b1",
        accent: "#d9f27a",
        aqua: "#7ad7f2",
        violet: "#b18cff"
      },
      maxWidth: { portfolio: "1440px" },
      spacing: { "section-gap": "148px" },
      borderRadius: { portfolio: "16px" }
    }
  },
  plugins: []
};
