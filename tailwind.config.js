/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandBlack: "#0a0a0a",
        brandWhite: "#ffffff",
        brandGray: "#cfcfcf",
      },
    },
  },
  plugins: [],
};
