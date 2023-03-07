// eslint-disable-next-line @typescript-eslint/no-var-requires
const { typewindTransforms } = require("typewind/transform");

/** @type {import("tailwindcss").Config} */
module.exports = {
  content: {
    files: [
      "./app/**/*.tsx",
      "./lib/components/**/*.tsx"
    ],
    transform: typewindTransforms
  },

  theme: {
    container: {
      center: true,
      padding: "2rem"
    },

    colors: {
      primary: "#C60303",
      secondary: "#DCAF06",

      "dark": {
        DEFAULT: "#121212",
        footer: "#0B0B0B"
      },

      "neutral": {
        DEFAULT: "#FFFFFF",
        100: "#C1C1C1"
      }
    },

    fontFamily: {
      "sans": ["Inter", "sans-serif"]
    },

    extend: {}
  },

  plugins: []
};