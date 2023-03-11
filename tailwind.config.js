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
      padding: "2rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1480px"
      }
    },

    colors: {
      transparent: "transparent",

      primary: {
        DEFAULT: "#C60303",
        light: "#DE3535",
        transluicid: "rgba(198, 3, 3, .65)"
      },

      secondary: "#DCAF06",

      dark: {
        DEFAULT: "#0E0E0E",
        100: "#181818",
        footer: "#0B0B0B"
      },

      neutral: {
        DEFAULT: "#FFFFFF",
        100: "#C4C4C4",
        200: "#9B9B9B"
      },

      success: "#35E700",

      link: "#009EFF"
    },

    fontFamily: {
      "sans": ["Inter", "sans-serif"]
    },

    extend: {
      backgroundImage: {
        header: "url('/images/header.jpeg')"
      }
    }
  },

  plugins: [
    require("@tailwindcss/line-clamp")
  ]
};